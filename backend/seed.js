const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const demoUsers = [
    {
        email: 'patient@demo.com',
        password: 'password123',
        userType: 'patient'
    },
    {
        email: 'doctor@demo.com',
        password: 'password123',
        userType: 'doctor'
    },
    {
        email: 'admin@demo.com',
        password: 'password123',
        userType: 'hospital'
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB for seeding');

        // Clear existing users
        await User.deleteMany({});
        console.log('🗑️  Cleared existing users');

        // Insert demo users
        for (const userData of demoUsers) {
            const user = new User(userData);
            await user.save();
            console.log(`👤 Created ${userData.userType}: ${userData.email}`);
        }

        console.log('✨ Seeding complete!');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }
}

seedDatabase();
