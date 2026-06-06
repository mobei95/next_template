export default {
  // 应用自身配置
  app: {
    // base_url: process.env.APP_BASE_URL ?? "http://localhost:3000",
    secret: process.env.APP_SECRET,
  },
  // mongoDB数据库
  mongodb: {
    uri: process.env.MONGODB_URI,
    database: process.env.MONGODB_DATABASE,
    replica_set: process.env.MONGODB_REPLICA_SET,
    auth_source: process.env.MONGODB_AUTH_SOURCE,
  },
  // redis数据库
  redis: {
    port: process.env.REDIS_PORT,
    host: process.env.REDIS_HOST,
    auth_pass: process.env.REDIS_AUTH_PASS,
  },
}