const { sequelize, connectDB } = require('../config/db');
const User = require('../models/User');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

const seedData = async () => {
  try {
    await connectDB();
    console.log('Force dropping and recreating database for seed...');
    await sequelize.sync({ force: true }); // DANGER: clears all data

    // 1. Create Users
    console.log('Seeding Users...');
    const users = await User.bulkCreate([
      {
        name: 'Admin User',
        email: 'admin@stitchstore.com',
        password: 'Admin@123',
        role: 'admin',
        phone: '1234567890',
        addresses: [{ street: '123 Tropical Ave', city: 'Kauai', state: 'HI', pincode: '96714', type: 'home' }]
      },
      {
        name: 'Test User',
        email: 'user@stitchstore.com',
        password: 'User@123',
        role: 'user',
        phone: '0987654321',
      }
    ], { individualHooks: true });

    // 2. Create Products
    console.log('Seeding Varied Products...');
    
    // Categorized web image fetching mapping
    const categoryData = {
      'Men': [
        { name: 'Tropical Print Cabana Shirt', url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800' },
        { name: 'Navy Minimalist Chinos', url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800' },
        { name: 'Classic Surf Boardshorts', url: 'https://images.unsplash.com/photo-1579624546413-1cf0e04d49a0?q=80&w=800' },
        { name: 'Men\'s Hawaiian Blazer', url: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=800' }
      ],
      'Women': [
        { name: '🌺 Ohana Floral Sundress', url: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800' },
        { name: 'Sunset Orange Maxi Dress', url: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=800' },
        { name: 'Waimea Premium Beach Tunic', url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=800' },
        { name: 'Classic Denim Shorts', url: 'https://images.unsplash.com/photo-1591369822096-fb14ce694e38?q=80&w=800' }
      ],
      'Kids': [
        { name: 'Blue "Experiment 626" Onesie', url: 'https://images.unsplash.com/photo-1519238398188-062e257f8ebc?q=80&w=800' },
        { name: 'Kids Tropical Swimsuit', url: 'https://images.unsplash.com/photo-1604467715878-83e5ddbd4a6e?q=80&w=800' },
        { name: 'Little Surfer Graphic Tee', url: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=800' }
      ],
      'Accessories': [
        { name: 'Premium Surfboard Wax Comb', url: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?q=80&w=800' },
        { name: 'Polarized Beach Sunglasses', url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800' },
        { name: 'Woven Straw Beach Tote', url: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800' },
        { name: 'Puka Shell Necklace', url: 'https://images.unsplash.com/photo-1620603780332-68daee46eece?q=80&w=800' }
      ]
    };

    const products = [];
    
    for (const [category, items] of Object.entries(categoryData)) {
      items.forEach((item, index) => {
        let price = Math.floor(Math.random() * 80) + 20;
        let originalPrice = price + Math.floor(Math.random() * 40);
        
        products.push({
          name: item.name,
          brand: 'Disney x StitchStore',
          description: `Experience the magic of island life with this specifically curated piece. The ${item.name} is designed with absolute tropical comfort in mind.`,
          category: category,
          images: [{ url: item.url, public_id: `img_${category}_${index}` }],
          price: price,
          originalPrice: originalPrice,
          stock: Math.floor(Math.random() * 50) + 5,
          sizes: category === 'Accessories' ? ['OS'] : ['S', 'M', 'L', 'XL'],
          tags: ['Tropical', category, 'Disney'],
          rating: (Math.random() * 1.5 + 3.5).toFixed(1), // 3.5 to 5.0
          numReviews: Math.floor(Math.random() * 50) + 1
        });
      });
    }

    await Product.bulkCreate(products);

    // 3. Create Coupons
    console.log('Seeding Coupons...');
    await Coupon.bulkCreate([
      { code: 'STITCH10', discountType: 'percentage', discountValue: 10, expiresAt: new Date('2026-12-31'), maxUses: 100 },
      { code: 'SAVE50', discountType: 'flat', discountValue: 50, expiresAt: new Date('2026-12-31'), maxUses: 50, minOrderAmount: 200 },
      { code: 'NEWUSER', discountType: 'percentage', discountValue: 15, expiresAt: new Date('2026-12-31'), maxUses: 500, minOrderAmount: 500 },
    ]);

    console.log('Database Successfully Seeded with Beautiful Data!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding Failed:', error);
    process.exit(1);
  }
};

seedData();
