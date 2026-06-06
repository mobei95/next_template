import mongoose from "mongoose";
import config from "@/config";

const { env: ENV } = config;


if (!globalThis._mongo_cache) {
  globalThis._mongo_cache = {
    conn: null,
    promise: null,
    replset: undefined,
  };
}

const cache = globalThis._mongo_cache;

/**
 * 构建 MongoDB 连接选项
 * @returns {Object}
 */
function buildOptions() {
  const options = {
    bufferCommands: false,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  };

  if (ENV.mongodb.database) {
    options.dbName = ENV.mongodb.database;
  }

  if (ENV.mongodb.replica_set) {
    options.replicaSet = ENV.mongodb.replica_set;
  }

  if (ENV.mongodb.auth_source) {
    options.authSource = ENV.mongodb.auth_source;
  }

  return options;
}

async function connect() {

  if (!env.mongodb.uri) {
    throw new Error("Missing env MONGODB_URI");
  }

  if (cache.conn) {
    return cache.conn;
  }

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(env.mongodb.uri, buildOptions())
      .then((instance) => instance);
  }

  cache.conn = await cache.promise;
  return cache.conn;
}

export default {
  /**
   * 连接数据库
   */
  connect,

  /**
   * 断开数据库连接
   */
  disconnect: async () => {
    if (!cache.conn) {
      return;
    }

    await mongoose.disconnect();
    cache.conn = null;
    cache.promise = null;
  },

  /**
   * 事务
   * @param {Function} callback 回调函数
   * @returns {Promise<any>} 返回结果
   */
  transaction: async (callback) => {
    const conn = await connect();

    if (cache.replset === undefined) {
      try {
        const hello = await conn.connection.db.admin().command({ hello: 1 });
        cache.replset = Boolean(hello.setName);
      } catch {
        cache.replset = false;
      }
    }

    if (!cache.replset) {
      // 非 replica set，直接执行（生产环境应部署 replica set 以保证事务安全）
      return callback(null);
    }

    const session = await conn.startSession();

    try {
      let result;
      await session.withTransaction(async () => {
        result = await callback(session);
      });
      return result;
    } finally {
      await session.endSession();
    }
  },

  /**
   * 获取 mongoose 实例
   * @returns {mongoose.Mongoose}
   */
  mongoose: () => {
    return mongoose;
  },
};
