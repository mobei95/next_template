export default (...middlewares) => {
  return (handler) => {
    return middlewares.reduceRight(
      (next, middleware) => middleware(next),
      handler,
    );
  };
};
