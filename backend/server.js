require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();


const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'Portfolio API is running' }));

app.use('/auth', require('./routes/auth'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/education', require('./routes/education'));
app.use('/api/projects', require('./routes/projects'));

// takes care of missing routes and errors
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((error, req, res, next) => 
{
  console.error(error);
  if (error.name === 'ValidationError')
  {
    return res.status(400).json({ message: Object.values(error.errors).map((e) => e.message).join(', ') });
  }
  if (error.name === 'CastError') return res.status(400).json({ message: 'Invalid id' });
  res.status(500).json({ message: error.message || 'Server error' });
});

const port = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(port, () => console.log(`Server listening on port ${port}`));
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
