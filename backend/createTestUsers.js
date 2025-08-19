const mongoose = require('mongoose');
const User = require('./models/User'); // Adjust path as needed
require('dotenv').config();

const testUsers = [
  {
    email: 'parent@example.com',
    password: 'password123',
    role: 'PARENT'
  },
  {
    email: 'admin@example.com',
    password: 'password123',
    role: 'ADMIN'
  }
];

async function createTestUsers() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create test users
    for (const userData of testUsers) {
      try {
        // Check if user already exists
        const existingUser = await User.findOne({ email: userData.email });
        
        if (existingUser) {
          console.log(`⚠️  User with email ${userData.email} already exists - skipping`);
          continue;
        }

        // Create new user (password will be hashed by pre('save') middleware)
        const user = new User(userData);
        await user.save();
        
        console.log(`✅ Created ${userData.role} user: ${userData.email}`);
      } catch (error) {
        console.error(`❌ Error creating user ${userData.email}:`, error.message);
      }
    }

    console.log('\n🎉 Test user creation completed!');
    
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  }
}

// Run the script
createTestUsers();