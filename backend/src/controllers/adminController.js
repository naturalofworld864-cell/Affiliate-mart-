const User = require('../models/User');
const Product = require('../models/Product');
const Click = require('../models/Click');

// GET /api/admin/dashboard
const getDashboard = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalProducts,
      totalClicks,
      totalConversions,
      revenueData,
      recentClicks,
      topProducts,
    ] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments({ isActive: true }),
      Click.countDocuments(),
      Click.countDocuments({ converted: true }),
      Click.aggregate([
        { $match: { converted: true } },
        { $group: { _id: null, total: { $sum: '$commission' } } },
      ]),
      Click.find()
        .populate('product', 'name slug')
        .sort({ createdAt: -1 })
        .limit(10),
      Product.find({ isActive: true })
        .sort({ clicks: -1 })
        .limit(5)
        .select('name slug clicks conversions averageRating'),
    ]);

    res.json({
      dashboard: {
        totalUsers,
        totalProducts,
        totalClicks,
        totalConversions,
        totalRevenue: revenueData[0]?.total || 0,
        conversionRate:
          totalClicks > 0
            ? ((totalConversions / totalClicks) * 100).toFixed(2)
            : 0,
        recentClicks,
        topProducts,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/users
const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, role, search } = req.query;
    const filter = {};
    if (role) filter.role = role;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [users, total] = await Promise.all([
      User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      User.countDocuments(filter),
    ]);

    res.json({
      users,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/admin/users/:id
const updateUser = async (req, res, next) => {
  try {
    const { role, isActive } = req.body;
    const updates = {};
    if (role) updates.role = role;
    if (typeof isActive === 'boolean') updates.isActive = isActive;

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User updated', user });
  } catch (error) {
    next(error);
  }
};

// GET /api/admin/analytics
const getAnalytics = async (req, res, next) => {
  try {
    const { days = 30 } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - Number(days));

    const clicksByDay = await Click.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          clicks: { $sum: 1 },
          conversions: {
            $sum: { $cond: ['$converted', 1, 0] },
          },
          revenue: {
            $sum: { $cond: ['$converted', '$commission', 0] },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const clicksByCategory = await Click.aggregate([
      { $match: { createdAt: { $gte: startDate } } },
      {
        $lookup: {
          from: 'products',
          localField: 'product',
          foreignField: '_id',
          as: 'productInfo',
        },
      },
      { $unwind: '$productInfo' },
      {
        $group: {
          _id: '$productInfo.category',
          clicks: { $sum: 1 },
          conversions: { $sum: { $cond: ['$converted', 1, 0] } },
        },
      },
      { $sort: { clicks: -1 } },
    ]);

    res.json({ analytics: { clicksByDay, clicksByCategory } });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard, getUsers, updateUser, getAnalytics };
