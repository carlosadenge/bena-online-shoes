// Runs when no route matched the request
function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

// Runs when something throws an unexpected error
function errorHandler(err, req, res, next) {
  console.error(err);
  const status = res.statusCode >= 400 ? res.statusCode : 500;
  res.status(status).json({ message: err.message || 'Something went wrong' });
}

module.exports = { notFound, errorHandler };