const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');
const express = require('express');
const mongoose = require('mongoose');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/jagdamba_foundation';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Jagdamba@2024';

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true },
    message: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'done', 'cancelled'],
      default: 'pending'
    },
    bookedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

const Booking = mongoose.model('Booking', bookingSchema);

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

function formatBooking(booking) {
  return {
    id: booking._id.toString(),
    name: booking.name,
    email: booking.email,
    phone: booking.phone,
    service: booking.service,
    message: booking.message,
    goals: booking.message,
    status: booking.status,
    bookedAt: booking.bookedAt,
    createdAt: booking.createdAt,
    updatedAt: booking.updatedAt
  };
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

app.post('/api/admin/auth', (req, res) => {
  try {
    const { password } = req.body;
    
    if (!password) {
      return res.status(400).json({ error: 'Password is required.' });
    }
    
    if (password === ADMIN_PASSWORD) {
      return res.json({ ok: true, message: 'Authentication successful' });
    } else {
      return res.status(401).json({ error: 'Invalid password.' });
    }
  } catch (error) {
    console.error('Auth error:', error);
    return res.status(500).json({ error: 'Authentication failed.' });
  }
});

app.post('/api/bookings', async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;

    if (!name || !email || !phone || !service) {
      return res.status(400).json({ error: 'Name, email, phone, and service are required.' });
    }

    const booking = await Booking.create({ name, email, phone, service, message });
    return res.status(201).json({ booking: formatBooking(booking) });
  } catch (error) {
    console.error('Create booking failed:', error);
    return res.status(500).json({ error: 'Unable to save booking right now.' });
  }
});

app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ bookedAt: -1 });
    return res.json({ bookings: bookings.map(formatBooking) });
  } catch (error) {
    console.error('Load bookings failed:', error);
    return res.status(500).json({ error: 'Unable to load bookings.' });
  }
});

app.patch('/api/bookings/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['pending', 'confirmed', 'done', 'cancelled'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ error: 'Invalid booking status.' });
    }

    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!booking) return res.status(404).json({ error: 'Booking not found.' });

    return res.json({ booking: formatBooking(booking) });
  } catch (error) {
    console.error('Update status failed:', error);
    return res.status(500).json({ error: 'Unable to update booking status.' });
  }
});

app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found.' });
    return res.json({ ok: true });
  } catch (error) {
    console.error('Delete booking failed:', error);
    return res.status(500).json({ error: 'Unable to delete booking.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
