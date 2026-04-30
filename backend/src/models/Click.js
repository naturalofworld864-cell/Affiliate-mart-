const mongoose = require('mongoose');

const clickSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    affiliateCode: {
      type: String,
    },
    ip: {
      type: String,
    },
    userAgent: {
      type: String,
    },
    referrer: {
      type: String,
    },
    converted: {
      type: Boolean,
      default: false,
    },
    conversionValue: {
      type: Number,
      default: 0,
    },
    commission: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

clickSchema.index({ product: 1, createdAt: -1 });
clickSchema.index({ affiliateCode: 1 });
clickSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Click', clickSchema);
