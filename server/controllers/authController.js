const jwt = require('jsonwebtoken');
const User = require('../models/User');

const DEFAULT_ADMIN = {
  name: 'Jeshika Admin',
  email: 'jeshika_admin@boundless.com',
  password: 'jess@123'
};

const LEGACY_DEMO_EMAILS = ['admin@boundlessmoments.com', 'jeshika_admin@boundless'];

function signToken(user) {
  // JWT secret setting: change JWT_SECRET in .env to a long random value.
  const secret = process.env.JWT_SECRET || 'dev_boundless_moments_secret';
  return jwt.sign({ id: user._id, role: user.role }, secret, { expiresIn: '7d' });
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid admin credentials.' });
    }

    return res.json({
      token: signToken(user),
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    return next(error);
  }
}

function me(req, res) {
  return res.json({ user: req.user });
}

async function ensureDefaultAdmin() {
  await User.deleteMany({ email: { $in: LEGACY_DEMO_EMAILS } });

  const admin = await User.findOne({ email: DEFAULT_ADMIN.email });

  if (!admin) {
    await User.create(DEFAULT_ADMIN);
    console.log(`Default admin ready: ${DEFAULT_ADMIN.email}`);
    return;
  }

  let changed = false;
  if (admin.name !== DEFAULT_ADMIN.name) {
    admin.name = DEFAULT_ADMIN.name;
    changed = true;
  }
  if (!(await admin.matchPassword(DEFAULT_ADMIN.password))) {
    admin.password = DEFAULT_ADMIN.password;
    changed = true;
  }
  if (changed) {
    await admin.save();
  }

  console.log(`Default admin ready: ${DEFAULT_ADMIN.email}`);
}

module.exports = { login, me, ensureDefaultAdmin };
