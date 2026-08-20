// Custom middleware: logs [METHOD] [PATH] [TIMESTAMP] for every incoming request
function requestLogger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.originalUrl} [${timestamp}]`);
  next();
}

module.exports = requestLogger;
