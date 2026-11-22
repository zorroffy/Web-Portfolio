const jwt = require('jsonwebtoken');
const User = require('../models/User');

// only lets people through if they have a valid token
exports.auth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    const bearerToken = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!bearerToken) return res.status(401).json({ message: 'please login first' });

    const payload = jwt.verify(bearerToken, process.env.JWT_SECRET);
    const usr = await User.findById(payload.id);
    if (!usr) return res.status(401).json({ message: 'account no longer exists' });

    req.user = usr;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// only lets the admin through
exports.adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  res.status(403).json({ message: 'Admin access required' });
};
