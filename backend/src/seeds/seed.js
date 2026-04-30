require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const BlogPost = require('../models/BlogPost');
const Click = require('../models/Click');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Product.deleteMany({}),
      BlogPost.deleteMany({}),
      Click.deleteMany({}),
    ]);
    console.log('Cleared existing data');

    // Create users
    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        role: 'admin',
      },
      {
        name: 'Jane Affiliate',
        email: 'affiliate@example.com',
        password: 'affiliate123',
        role: 'affiliate',
        affiliateCode: 'JANE2024',
      },
      {
        name: 'John Doe',
        email: 'user@example.com',
        password: 'user1234',
        role: 'user',
      },
    ]);
    console.log('Created users');

    // Create products
    const products = await Product.create([
      {
        name: 'Wireless Noise-Cancelling Headphones',
        description:
          'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and frequent travelers.',
        shortDescription: 'Premium ANC headphones with 30hr battery',
        price: 299.99,
        comparePrice: 349.99,
        category: 'Electronics',
        tags: ['headphones', 'wireless', 'noise-cancelling', 'bluetooth'],
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500',
        ],
        affiliateUrl: 'https://example.com/headphones?ref=affiliate',
        merchant: 'TechStore',
        commissionRate: 8,
        isFeatured: true,
        reviews: [
          {
            user: users[2]._id,
            name: 'John Doe',
            rating: 5,
            comment: 'Best headphones I have ever owned. Amazing sound quality!',
          },
        ],
        metaTitle: 'Best Wireless Noise-Cancelling Headphones 2024',
        metaDescription:
          'Shop premium wireless ANC headphones with 30hr battery. Free shipping available.',
      },
      {
        name: 'Smart Fitness Watch Pro',
        description:
          'Advanced fitness tracker with GPS, heart rate monitor, sleep tracking, and 7-day battery life. Water-resistant to 50m with a vibrant AMOLED display.',
        shortDescription: 'Advanced fitness watch with GPS & HR monitor',
        price: 199.99,
        comparePrice: 249.99,
        category: 'Electronics',
        tags: ['smartwatch', 'fitness', 'GPS', 'health'],
        images: [
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        ],
        affiliateUrl: 'https://example.com/smartwatch?ref=affiliate',
        merchant: 'FitGear',
        commissionRate: 10,
        isFeatured: true,
        metaTitle: 'Smart Fitness Watch Pro - GPS & Heart Rate Monitor',
        metaDescription:
          'Track your fitness with GPS, heart rate monitoring, and 7-day battery.',
      },
      {
        name: 'Professional DSLR Camera Kit',
        description:
          'Full-frame DSLR camera with 24-70mm lens kit. 45MP sensor, 4K video recording, dual card slots, and weather-sealed body for professional photography.',
        shortDescription: 'Full-frame DSLR with 24-70mm lens kit',
        price: 2499.99,
        comparePrice: 2999.99,
        category: 'Electronics',
        tags: ['camera', 'DSLR', 'photography', 'professional'],
        images: [
          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
        ],
        affiliateUrl: 'https://example.com/camera?ref=affiliate',
        merchant: 'PhotoWorld',
        commissionRate: 5,
        isFeatured: true,
        metaTitle: 'Professional DSLR Camera Kit - 45MP Full Frame',
        metaDescription:
          'Professional full-frame DSLR camera with 24-70mm lens. 4K video and weather-sealed.',
      },
      {
        name: 'Ergonomic Standing Desk',
        description:
          'Electric height-adjustable standing desk with memory presets, cable management, and solid bamboo top. Supports up to 300 lbs with quiet motor.',
        shortDescription: 'Electric adjustable standing desk with bamboo top',
        price: 549.99,
        comparePrice: 699.99,
        category: 'Home & Garden',
        tags: ['desk', 'ergonomic', 'standing-desk', 'office'],
        images: [
          'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500',
        ],
        affiliateUrl: 'https://example.com/desk?ref=affiliate',
        merchant: 'OfficePro',
        commissionRate: 7,
        metaTitle: 'Ergonomic Electric Standing Desk - Bamboo Top',
        metaDescription: 'Height-adjustable standing desk with bamboo top and memory presets.',
      },
      {
        name: 'Running Shoes Ultra Boost',
        description:
          'Lightweight running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole. Perfect for daily training and long runs.',
        shortDescription: 'Lightweight running shoes with responsive cushioning',
        price: 149.99,
        comparePrice: 179.99,
        category: 'Sports',
        tags: ['running', 'shoes', 'athletic', 'fitness'],
        images: [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        ],
        affiliateUrl: 'https://example.com/shoes?ref=affiliate',
        merchant: 'SportZone',
        commissionRate: 12,
        metaTitle: 'Ultra Boost Running Shoes - Lightweight & Responsive',
        metaDescription: 'Shop lightweight running shoes with responsive cushioning. Free returns.',
      },
      {
        name: 'Organic Skincare Set',
        description:
          'Complete organic skincare routine with cleanser, toner, serum, and moisturizer. Made with natural ingredients, suitable for all skin types.',
        shortDescription: '4-piece organic skincare set for all skin types',
        price: 89.99,
        comparePrice: 119.99,
        category: 'Health & Beauty',
        tags: ['skincare', 'organic', 'natural', 'beauty'],
        images: [
          'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500',
        ],
        affiliateUrl: 'https://example.com/skincare?ref=affiliate',
        merchant: 'NaturalGlow',
        commissionRate: 15,
        isFeatured: true,
        metaTitle: 'Organic Skincare Set - Natural & Gentle',
        metaDescription: 'Complete organic skincare routine. Natural ingredients for all skin types.',
      },
      {
        name: 'JavaScript: The Definitive Guide',
        description:
          'The comprehensive guide to JavaScript programming. Covers ES2024 features, async programming, Node.js, and modern web development best practices.',
        shortDescription: 'Comprehensive JS guide covering ES2024 and modern web dev',
        price: 49.99,
        category: 'Books',
        tags: ['javascript', 'programming', 'web-development', 'book'],
        images: [
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
        ],
        affiliateUrl: 'https://example.com/js-book?ref=affiliate',
        merchant: 'BookHaven',
        commissionRate: 6,
        metaTitle: 'JavaScript: The Definitive Guide - ES2024 Edition',
        metaDescription: 'Master JavaScript with the definitive guide. Covers ES2024 and Node.js.',
      },
      {
        name: 'Smart Home Hub Controller',
        description:
          'Central smart home controller compatible with Alexa, Google Home, and HomeKit. Controls lights, thermostats, locks, and cameras from one app.',
        shortDescription: 'Universal smart home hub for all ecosystems',
        price: 129.99,
        comparePrice: 159.99,
        category: 'Electronics',
        tags: ['smart-home', 'IoT', 'automation', 'hub'],
        images: [
          'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=500',
        ],
        affiliateUrl: 'https://example.com/smart-hub?ref=affiliate',
        merchant: 'SmartLiving',
        commissionRate: 9,
        metaTitle: 'Smart Home Hub - Works with Alexa, Google & HomeKit',
        metaDescription: 'Control your entire smart home from one device. Universal compatibility.',
      },
    ]);
    console.log('Created products');

    // Create blog posts
    await BlogPost.create([
      {
        title: 'Top 10 Must-Have Tech Gadgets for 2024',
        content: `
# Top 10 Must-Have Tech Gadgets for 2024

Technology continues to evolve at a rapid pace, and 2024 brings some exciting new gadgets that can enhance your daily life. Here's our curated list of the top 10 must-have tech gadgets this year.

## 1. Wireless Noise-Cancelling Headphones

In a world full of distractions, quality noise-cancelling headphones are essential. The latest models offer 30+ hours of battery life, superior ANC, and crystal-clear audio quality.

## 2. Smart Fitness Watches

Health tracking has never been more advanced. Modern fitness watches offer GPS tracking, heart rate monitoring, sleep analysis, and even ECG capabilities right on your wrist.

## 3. Professional Cameras

Whether you're a content creator or photography enthusiast, the latest DSLR and mirrorless cameras offer incredible image quality with features that were once only available to professionals.

## 4. Smart Home Hubs

Consolidate all your smart home devices into one central hub. The latest controllers work seamlessly with Alexa, Google Home, and Apple HomeKit.

## 5. Portable Power Banks

With 20,000+ mAh capacity and fast charging support, modern power banks can keep all your devices charged throughout the day.

## Tips for Smart Shopping

- Always compare prices across multiple retailers
- Check for seasonal sales and promotional codes
- Read user reviews before purchasing
- Consider refurbished options for premium products

*Stay tuned for more tech reviews and buying guides!*
        `.trim(),
        excerpt:
          'Discover the top 10 must-have tech gadgets for 2024, from noise-cancelling headphones to smart home controllers.',
        author: users[0]._id,
        coverImage:
          'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800',
        category: 'Technology',
        tags: ['tech', 'gadgets', '2024', 'buying-guide'],
        relatedProducts: [products[0]._id, products[1]._id, products[7]._id],
        isPublished: true,
        metaTitle: 'Top 10 Must-Have Tech Gadgets 2024 | Buying Guide',
        metaDescription:
          'Discover the best tech gadgets of 2024. Expert reviews and buying guides for headphones, smartwatches, cameras, and more.',
      },
      {
        title: 'How to Build a Home Office on a Budget',
        content: `
# How to Build a Home Office on a Budget

Working from home has become the norm for many professionals. Here's how to set up an ergonomic and productive home office without breaking the bank.

## Essential Equipment

### 1. A Good Desk
Invest in an ergonomic desk that promotes good posture. Standing desks have become more affordable and offer health benefits for those who sit for long hours.

### 2. Comfortable Chair
Your chair is arguably the most important piece of office furniture. Look for ergonomic options with lumbar support and adjustable height.

### 3. Proper Lighting
Good lighting reduces eye strain and improves productivity. A combination of natural light and a quality desk lamp is ideal.

## Budget Tips

- Look for sales during Black Friday and Prime Day
- Consider certified refurbished products
- Start with essentials and upgrade over time
- Check marketplace listings for gently used furniture

## Conclusion

Building a home office doesn't have to be expensive. Focus on the essentials first, and gradually add improvements as your budget allows.
        `.trim(),
        excerpt:
          'Set up an ergonomic and productive home office without breaking the bank with these budget-friendly tips.',
        author: users[0]._id,
        coverImage:
          'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800',
        category: 'Lifestyle',
        tags: ['home-office', 'budget', 'productivity', 'ergonomic'],
        relatedProducts: [products[3]._id],
        isPublished: true,
        metaTitle: 'Build a Home Office on a Budget | Complete Guide',
        metaDescription:
          'Learn how to set up an ergonomic home office on a budget. Tips for desks, chairs, and productivity tools.',
      },
      {
        title: 'Beginner Guide to Affiliate Marketing in 2024',
        content: `
# Beginner Guide to Affiliate Marketing in 2024

Affiliate marketing remains one of the most accessible ways to earn passive income online. This guide covers everything you need to know to get started.

## What is Affiliate Marketing?

Affiliate marketing is a performance-based marketing model where you earn commissions for promoting other companies' products. When someone makes a purchase through your unique referral link, you earn a percentage of the sale.

## Getting Started

### 1. Choose Your Niche
Select a niche you're passionate about and that has a good market. Popular niches include technology, health & fitness, personal finance, and lifestyle.

### 2. Build Your Platform
Create a website or blog where you can share valuable content. Focus on providing genuine value to your audience through reviews, comparisons, and guides.

### 3. Join Affiliate Programs
Sign up for affiliate programs relevant to your niche. Popular networks include Amazon Associates, ShareASale, CJ Affiliate, and individual brand programs.

### 4. Create Quality Content
Focus on creating helpful, honest content that solves your audience's problems. Product reviews, comparison articles, and how-to guides perform well.

## Best Practices

- Always disclose affiliate relationships
- Only promote products you genuinely recommend
- Focus on providing value, not just selling
- Track your performance and optimize
- Diversify your income sources

## Conclusion

Affiliate marketing takes time and effort, but it can be a rewarding source of income when done right.
        `.trim(),
        excerpt:
          'Everything you need to know about starting affiliate marketing in 2024, from choosing a niche to creating content.',
        author: users[0]._id,
        coverImage:
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
        category: 'Marketing',
        tags: ['affiliate-marketing', 'passive-income', 'beginner-guide'],
        isPublished: true,
        metaTitle: 'Beginner Guide to Affiliate Marketing 2024',
        metaDescription:
          'Learn affiliate marketing from scratch. Step-by-step guide for beginners with tips and best practices.',
      },
    ]);
    console.log('Created blog posts');

    // Create sample clicks
    const clickData = [];
    const now = new Date();
    for (let i = 0; i < 100; i++) {
      const daysAgo = Math.floor(Math.random() * 30);
      const date = new Date(now);
      date.setDate(date.getDate() - daysAgo);

      const productIndex = Math.floor(Math.random() * products.length);
      const converted = Math.random() < 0.15;

      clickData.push({
        product: products[productIndex]._id,
        affiliateCode: Math.random() < 0.6 ? 'JANE2024' : undefined,
        ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
        userAgent: 'Mozilla/5.0 (Sample Data)',
        converted,
        conversionValue: converted ? products[productIndex].price : 0,
        commission: converted
          ? products[productIndex].price *
            (products[productIndex].commissionRate / 100)
          : 0,
        createdAt: date,
      });
    }
    await Click.insertMany(clickData);
    console.log('Created sample clicks');

    console.log('\n--- Seed Complete ---');
    console.log('Admin:     admin@example.com / admin123');
    console.log('Affiliate: affiliate@example.com / affiliate123');
    console.log('User:      user@example.com / user1234');
    console.log('---');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
