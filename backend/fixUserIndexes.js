const mongoose = require('mongoose');
require('dotenv').config();

async function fixUserIndexes() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get the users collection
    const db = mongoose.connection.db;
    const usersCollection = db.collection('users');

    // List current indexes
    const indexes = await usersCollection.indexes();
    console.log('Current indexes:', indexes.map(idx => idx.name));

    // Drop the username index if it exists
    try {
      await usersCollection.dropIndex('username_1');
      console.log('✅ Dropped username_1 index');
    } catch (error) {
      if (error.code === 27) {
        console.log('ℹ️  username_1 index does not exist (already dropped)');
      } else {
        throw error;
      }
    }

    // List indexes after cleanup
    const finalIndexes = await usersCollection.indexes();
    console.log('Final indexes:', finalIndexes.map(idx => idx.name));

    console.log('\n🎉 Index cleanup completed!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  }
}

// Run the script
fixUserIndexes();