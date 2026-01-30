const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.sendStatus(401);

  try {
    const decoded = jwt.verify(token, "SECRET");
    req.userId = decoded.id;
    next();
  } catch {
    res.sendStatus(401);
  }
};
