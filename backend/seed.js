// sets up the admin account when npm run seed is run
require('dotenv').config();

const mongoose = require('mongoose');
const User = require('./models/User');

(async () => 
{
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const adminEmail = (process.env.ADMIN_EMAIL || 'admin@portfolio.com').toLowerCase();
    // clears out any older admin so only one is left

    await User.deleteMany({ $or: [{ role: 'admin' }, { email: adminEmail }] });

    await User.create({
      name: process.env.ADMIN_NAME || 'Admin',
      email: adminEmail,
      password: process.env.ADMIN_PASSWORD || 'Admin123!',
      role: 'admin',
    });
    console.log(`Admin ready: ${adminEmail}`);
  } catch (error) 
  
  {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
