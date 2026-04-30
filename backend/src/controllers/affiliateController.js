const Click = require('../models/Click');
const Product = require('../models/Product');
const User = require('../models/User');

// POST /api/affiliate/click
const trackClick = async (req, res, next) => {
  try {
    const { productId, affiliateCode } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const click = await Click.create({
      product: productId,
      user: req.user?._id,
      affiliateCode,
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      referrer: req.headers.referer || '',
    });

    // Increment product click count
    product.clicks += 1;
    await product.save();

    res.status(201).json({
      message: 'Click tracked',
      clickId: click._id,
      affiliateUrl: product.affiliateUrl,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/affiliate/conversion
const trackConversion = async (req, res, next) => {
  try {
    const { clickId, value } = req.body;

    const click = await Click.findById(clickId).populate('product');
    if (!click) {
      return res.status(404).json({ message: 'Click not found' });
    }

    click.converted = true;
    click.conversionValue = value || click.product.price;
    click.commission =
      click.conversionValue * (click.product.commissionRate / 100);
    await click.save();

    // Update product conversions
    click.product.conversions += 1;
    await click.product.save();

    // Update affiliate earnings
    if (click.affiliateCode) {
      await User.findOneAndUpdate(
        { affiliateCode: click.affiliateCode },
        { $inc: { totalEarnings: click.commission } }
      );
    }

    res.json({ message: 'Conversion tracked', click });
  } catch (error) {
    next(error);
  }
};

// GET /api/affiliate/stats
const getAffiliateStats = async (req, res, next) => {
  try {
    const { affiliateCode } = req.user;
    if (!affiliateCode) {
      return res.status(400).json({ message: 'No affiliate code found' });
    }

    const [clicks, conversions, revenue] = await Promise.all([
      Click.countDocuments({ affiliateCode }),
      Click.countDocuments({ affiliateCode, converted: true }),
      Click.aggregate([
        { $match: { affiliateCode, converted: true } },
        { $group: { _id: null, total: { $sum: '$commission' } } },
      ]),
    ]);

    const conversionRate = clicks > 0 ? ((conversions / clicks) * 100).toFixed(2) : 0;

    res.json({
      stats: {
        clicks,
        conversions,
        conversionRate: Number(conversionRate),
        totalRevenue: revenue[0]?.total || 0,
        affiliateCode,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/affiliate/clicks
const getClickHistory = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const filter = {};
    if (req.user.role === 'affiliate') {
      filter.affiliateCode = req.user.affiliateCode;
    }

    const [clicks, total] = await Promise.all([
      Click.find(filter)
        .populate('product', 'name slug price')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Click.countDocuments(filter),
    ]);

    res.json({
      clicks,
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

module.exports = {
  trackClick,
  trackConversion,
  getAffiliateStats,
  getClickHistory,
};
