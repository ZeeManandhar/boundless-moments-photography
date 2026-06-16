const Booking = require('../models/Booking');
const ContactMessage = require('../models/ContactMessage');
const PortfolioItem = require('../models/PortfolioItem');

async function getDashboard(req, res, next) {
  try {
    const [bookings, inquiries, portfolio, recentInquiries, recentBookings, categories] = await Promise.all([
      Booking.countDocuments(),
      ContactMessage.countDocuments(),
      PortfolioItem.countDocuments(),
      ContactMessage.find({}).sort({ createdAt: -1 }).limit(5),
      Booking.find({}).sort({ createdAt: -1 }).limit(5),
      PortfolioItem.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }, { $sort: { count: -1 } }])
    ]);

    return res.json({
      counts: {
        bookings,
        inquiries,
        portfolio,
        clients: 150,
        views: 12840
      },
      recentInquiries,
      recentBookings,
      categories
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { getDashboard };
