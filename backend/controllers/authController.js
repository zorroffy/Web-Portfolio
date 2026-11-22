const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (usr) =>
  jwt.sign({ id: usr._id, role: usr.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

const createAuthResponse = (usr) => ({
  token: generateToken(usr),
  user: { id: usr._id, name: usr.name, email: usr.email, role: usr.role },
});
// creates a new account, always as a regular user


exports.register = async (req, res, next) => 
{
  try {


    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'fill in name, email, and password' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'password has to be at least 6 characters long.' });
    }
    if (await User.findOne({ email: email.toLowerCase() })) {
      return res.status(409).json({ message: 'email is already in use.' });
    }
    const usr = await User.create({ name, email, password, role: 'user' });
    res.status(201).json(createAuthResponse(usr));
  } catch (err) {
    next(err);
  }

};

// checks the email and password and hands back a token
exports.login = async (req, res, next) => 
{
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Please enter your email and password to continue.' });
    }
    const usr = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!usr || !(await usr.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    res.json(createAuthResponse(usr));
  } catch (err) {
    next(err);
  }
};

// nothing needed here, the browser just drops the token
exports.logout = (req, res) =>
 {
  res.json({ message: 'Logged out successfully' });
};

// lets the app know who's logged in
exports.currentUser = (req, res) => {
  const usr = req.user;
  res.json({ user: { id: usr._id, name: usr.name, email: usr.email, role: usr.role } });
  
};
