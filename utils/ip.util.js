exports.getUserIP = (req) =>
  req.headers["x-forwarded-for"]?.split(",")[0] ||
  req.connection.remoteAddress ||
  "unknown";
