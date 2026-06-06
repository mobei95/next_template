import db from "@/db"

const { mongoose: MONGODB } = db;

export default () => {
  return (handler) => {
    return async (request, context = {}) => {
      await MONGODB.connect();
      return handler(request, context);
    };
  }
}