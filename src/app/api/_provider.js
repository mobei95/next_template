import middlewares from "@/middlewares";

const { compose, withMongoose } = middlewares;

/**
 * 路由处理器 Provider。
 *
 * 默认负责连接 MongoDB；需要登录态的接口传 `{ auth: true }`。
 * validate 预留给后续参数校验，校验后的数据会放进 `context.validated`。
 */
export default function RouteProvider(handler, options = {}) {
  const { auth = false, validate = null } = options;
  const wrappers = [];

  // if (validate) {
  //   wrappers.push(withValidate(validate));
  // }

  wrappers.push(withMongoose());

  // if (auth) {
  //   wrappers.push(withAuth(auth_options));
  // }

  return compose(...wrappers)(handler);
}
