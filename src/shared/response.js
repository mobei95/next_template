export default {
  ok: (data = null) => {
    return Response.json({
      data,
    });
  },

  fail: (code, message, status = 400) => {
    return Response.json(
      {
        error: {
          code,
          message,
        },
      },
      {
        status,
      },
    );
  },

  error: (error) => {
    console.error(error);

    return Response.json(
      {
        error: {
          code: "internal_error",
          message: "Internal server error",
        },
      },
      {
        status: 500,
      },
    );
  },
};
