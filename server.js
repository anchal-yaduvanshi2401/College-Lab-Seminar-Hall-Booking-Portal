require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/campusresource';
const SESSION_SECRET = process.env.SESSION_SECRET || 'campusresource-dev-secret';
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@campus.edu').toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@123';

const VALID_SLOTS = [
  'Morning (9AM-12PM)',
  'Afternoon (1PM-4PM)',
  'Evening (4PM-7PM)'
];

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
  })
);
app.use(express.static(path.join(__dirname, 'public')));

// Mongoose Schemas & Models
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'faculty'], default: 'student' },
    department: { type: String, trim: true, default: 'General' }
  },
  { timestamps: true }
);

const resourceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['Lab', 'Seminar Hall', 'Conference Room', 'Auditorium'],
      required: true
    },
    capacity: { type: Number, required: true, min: 1 },
    facilities: { type: String, required: true, trim: true },
    location: { type: String, trim: true, default: 'Main Campus' }
  },
  { timestamps: true }
);

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    resource: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource', required: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    timeSlot: { type: String, enum: VALID_SLOTS, required: true },
    purpose: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending'
    }
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
const Resource = mongoose.model('Resource', resourceSchema);
const Booking = mongoose.model('Booking', bookingSchema);

// Seed default resources if empty
async function seedDefaultResources() {
  const count = await Resource.countDocuments();
  if (count === 0) {
    await Resource.insertMany([
      {
        name: 'AI & ML Computer Lab',
        type: 'Lab',
        capacity: 60,
        facilities: 'Projector + High-Speed Wi-Fi',
        location: 'Academic Block A, 2nd Floor'
      },
      {
        name: 'Main Seminar Hall',
        type: 'Seminar Hall',
        capacity: 150,
        facilities: 'Audio System + AC + Stage',
        location: 'Administrative Block, 1st Floor'
      },
      {
        name: 'Conference Room B',
        type: 'Conference Room',
        capacity: 25,
        facilities: 'Smart Board + Video Conferencing',
        location: 'Academic Block B, Ground Floor'
      },
      {
        name: 'Central Auditorium',
        type: 'Auditorium',
        capacity: 400,
        facilities: 'Full AV Setup + Green Room',
        location: 'Cultural & Convention Center'
      }
    ]);
    console.log('Seeded 4 default college resources.');
  }
}

// Auth Middlewares
function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required.' });
  }
  next();
}

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role, department } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail === ADMIN_EMAIL) {
      return res.status(400).json({ error: 'This email is reserved for administration.' });
    }

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userRole = role === 'faculty' ? 'faculty' : 'student';

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: userRole,
      department: department ? department.trim() : 'General'
    });

    req.session.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department
    };

    res.status(201).json({ message: 'Registration successful.', user: req.session.user });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Server error during registration.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    const normalizedEmail = email.trim().toLowerCase();

    // Check Admin credentials from .env
    if (normalizedEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      req.session.user = {
        id: 'admin',
        name: 'Campus Admin',
        email: ADMIN_EMAIL,
        role: 'admin',
        department: 'Administration'
      };
      return res.json({ message: 'Admin login successful.', user: req.session.user });
    }

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    req.session.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department
    };

    res.json({ message: 'Login successful.', user: req.session.user });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Server error during login.' });
  }
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Could not log out.' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out successfully.' });
  });
});

app.get('/api/auth/me', (req, res) => {
  res.json({ user: req.session.user || null });
});

// Resource Routes
app.get('/api/resources', async (req, res) => {
  try {
    const { search, type, minCapacity } = req.query;
    const filter = {};

    if (type && type !== 'All') {
      filter.type = type;
    }
    if (minCapacity && !Number.isNaN(Number(minCapacity))) {
      filter.capacity = { $gte: Number(minCapacity) };
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ name: regex }, { facilities: regex }, { location: regex }];
    }

    const resources = await Resource.find(filter).sort({ capacity: 1, name: 1 });
    res.json({ resources });
  } catch (err) {
    console.error('Get resources error:', err);
    res.status(500).json({ error: 'Failed to load resources.' });
  }
});

app.post('/api/resources', requireAdmin, async (req, res) => {
  try {
    const { name, type, capacity, facilities, location } = req.body;
    if (!name || !type || !capacity || !facilities) {
      return res.status(400).json({ error: 'Name, type, capacity, and facilities are required.' });
    }
    const capNum = Number(capacity);
    if (Number.isNaN(capNum) || capNum < 1) {
      return res.status(400).json({ error: 'Capacity must be a positive number.' });
    }

    const resource = await Resource.create({
      name: name.trim(),
      type,
      capacity: capNum,
      facilities: facilities.trim(),
      location: location ? location.trim() : 'Main Campus'
    });

    res.status(201).json({ message: 'Resource added successfully.', resource });
  } catch (err) {
    console.error('Add resource error:', err);
    res.status(500).json({ error: 'Failed to add resource.' });
  }
});

app.delete('/api/resources/:id', requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Resource.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Resource not found.' });
    }
    await Booking.deleteMany({ resource: id });
    res.json({ message: 'Resource and its associated bookings deleted.' });
  } catch (err) {
    console.error('Delete resource error:', err);
    res.status(500).json({ error: 'Failed to delete resource.' });
  }
});

// Booking Routes
app.get('/api/bookings/availability', async (req, res) => {
  try {
    const { resourceId, date } = req.query;
    if (!resourceId || !date) {
      return res.status(400).json({ error: 'resourceId and date are required.' });
    }

    const activeBookings = await Booking.find({
      resource: resourceId,
      date,
      status: { $in: ['Pending', 'Approved'] }
    }).select('timeSlot status');

    const bookedSlots = activeBookings.map((b) => ({
      timeSlot: b.timeSlot,
      status: b.status
    }));

    res.json({ bookedSlots, validSlots: VALID_SLOTS });
  } catch (err) {
    console.error('Availability error:', err);
    res.status(500).json({ error: 'Failed to check availability.' });
  }
});

app.post('/api/bookings', requireAuth, async (req, res) => {
  try {
    if (req.session.user.role === 'admin') {
      return res.status(403).json({ error: 'Admins cannot submit user bookings. Use a student/faculty account.' });
    }

    const { resourceId, date, timeSlot, purpose } = req.body;
    if (!resourceId || !date || !timeSlot || !purpose || !purpose.trim()) {
      return res.status(400).json({ error: 'Resource, date, time slot, and purpose are required.' });
    }
    if (!VALID_SLOTS.includes(timeSlot)) {
      return res.status(400).json({ error: 'Invalid time slot selected.' });
    }

    const today = new Date().toISOString().split('T')[0];
    if (date < today) {
      return res.status(400).json({ error: 'Cannot book a date in the past.' });
    }

    const resource = await Resource.findById(resourceId);
    if (!resource) {
      return res.status(404).json({ error: 'Selected resource does not exist.' });
    }

    // Server-side conflict prevention
    const conflict = await Booking.findOne({
      resource: resourceId,
      date,
      timeSlot,
      status: { $in: ['Pending', 'Approved'] }
    });

    if (conflict) {
      return res.status(409).json({
        error: `Slot already ${conflict.status.toLowerCase()} for ${resource.name} on ${date} (${timeSlot}).`
      });
    }

    const booking = await Booking.create({
      user: req.session.user.id,
      resource: resourceId,
      date,
      timeSlot,
      purpose: purpose.trim(),
      status: 'Pending'
    });

    res.status(201).json({
      message: 'Booking request submitted and is pending admin approval.',
      booking
    });
  } catch (err) {
    console.error('Create booking error:', err);
    res.status(500).json({ error: 'Failed to create booking.' });
  }
});

app.get('/api/bookings/my', requireAuth, async (req, res) => {
  try {
    if (req.session.user.role === 'admin') {
      return res.json({ bookings: [] });
    }
    const bookings = await Booking.find({ user: req.session.user.id })
      .populate('resource', 'name type capacity location')
      .sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    console.error('My bookings error:', err);
    res.status(500).json({ error: 'Failed to fetch your bookings.' });
  }
});

app.delete('/api/bookings/:id', requireAuth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found.' });
    }
    if (booking.user.toString() !== req.session.user.id) {
      return res.status(403).json({ error: 'You can only cancel your own bookings.' });
    }
    if (booking.status !== 'Pending') {
      return res.status(400).json({ error: 'Only Pending bookings can be cancelled.' });
    }

    await Booking.findByIdAndDelete(booking._id);
    res.json({ message: 'Booking cancelled successfully.' });
  } catch (err) {
    console.error('Cancel booking error:', err);
    res.status(500).json({ error: 'Failed to cancel booking.' });
  }
});

// Admin Routes
app.get('/api/admin/bookings', requireAdmin, async (req, res) => {
  try {
    const [bookings, totalResources] = await Promise.all([
      Booking.find()
        .populate('user', 'name email role department')
        .populate('resource', 'name type capacity location')
        .sort({ createdAt: -1 }),
      Resource.countDocuments()
    ]);

    const stats = {
      totalResources,
      totalBookings: bookings.length,
      pendingRequests: bookings.filter((b) => b.status === 'Pending').length,
      approvedBookings: bookings.filter((b) => b.status === 'Approved').length
    };

    res.json({ bookings, stats });
  } catch (err) {
    console.error('Admin bookings error:', err);
    res.status(500).json({ error: 'Failed to load admin dashboard data.' });
  }
});

app.patch('/api/admin/bookings/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ error: 'Status must be Approved or Rejected.' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found.' });
    }
    if (booking.status !== 'Pending') {
      return res.status(400).json({ error: `Booking is already ${booking.status}.` });
    }

    booking.status = status;
    await booking.save();

    res.json({ message: `Booking ${status.toLowerCase()} successfully.`, booking });
  } catch (err) {
    console.error('Update booking status error:', err);
    res.status(500).json({ error: 'Failed to update booking status.' });
  }
});

// Connect to MongoDB (with automatic in-memory fallback) and start server
async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 3000 });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.warn(`Local MongoDB unavailable (${err.message}). Starting in-memory MongoDB...`);
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    const memUri = mongod.getUri();
    await mongoose.connect(memUri);
    console.log('Connected to in-memory MongoDB');
  }

  await seedDefaultResources();
  app.listen(PORT, () => {
    console.log(`CampusResource server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal startup error:', err);
  process.exit(1);
});
