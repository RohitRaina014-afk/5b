require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/db_5a';

const sampleUsers = [
    {
        userId: 'U001',
        name: 'Alice Smith',
        email: 'alice@example.com',
        age: 28,
        hobbies: ['reading', 'swimming'],
        bio: 'Avid reader and tech enthusiast.',
        createdAt: new Date()
    },
    {
        userId: 'U002',
        name: 'Bob Jones',
        email: 'bob@example.com',
        age: 35,
        hobbies: ['cycling', 'gaming'],
        bio: 'Loves playing video games and hiking.',
        createdAt: new Date()
    },
    {
        userId: 'U003',
        name: 'Charlie Brown',
        email: 'charlie@example.com',
        age: 30,
        hobbies: ['cooking', 'reading'],
        bio: 'Aspiring chef. Likes reading recipe books.',
        createdAt: new Date()
    }
];

function logStats(explainResult) {
    const resultObj = Array.isArray(explainResult) ? explainResult[0] : explainResult;
    const stats = resultObj.executionStats || resultObj;
    
    console.log(`- Keys Examined: ${stats.totalKeysExamined !== undefined ? stats.totalKeysExamined : 'N/A'}`);
    console.log(`- Documents Examined: ${stats.totalDocsExamined !== undefined ? stats.totalDocsExamined : 'N/A'}`);
    console.log(`- Execution Time (ms): ${stats.executionTimeMillis !== undefined ? stats.executionTimeMillis : 'N/A'}`);
}

async function runIndexTests() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB for Index Testing.');

        // Clear existing data
        await User.deleteMany({});
        console.log('Cleared existing users.');

        // Insert sample data
        await User.insertMany(sampleUsers);
        console.log('Sample data inserted.');

        // Wait to ensure indexes are fully built in MongoDB
        await User.syncIndexes();
        console.log('Indexes synchronized.');

        // 1. Single field index on name
        console.log('\n--- Test: Single Field Index on Name ---');
        const explainName = await User.find({ name: 'Alice Smith' }).explain('executionStats');
        logStats(explainName);

        // 2. Compound index on email and age
        console.log('\n--- Test: Compound Index on Email & Age ---');
        const explainEmailAge = await User.find({ email: 'bob@example.com', age: 35 }).explain('executionStats');
        logStats(explainEmailAge);

        // 3. Multikey index on hobbies
        console.log('\n--- Test: Multikey Index on Hobbies ---');
        const explainHobbies = await User.find({ hobbies: 'reading' }).explain('executionStats');
        logStats(explainHobbies);

        // 4. Text index on bio
        console.log('\n--- Test: Text Index on Bio ---');
        const explainBio = await User.find({ $text: { $search: 'reading' } }).explain('executionStats');
        logStats(explainBio);

        // 5. Hashed index on userId
        console.log('\n--- Test: Hashed Index on userId ---');
        const explainHashed = await User.find({ userId: 'U003' }).explain('executionStats');
        logStats(explainHashed);

    } catch (err) {
        console.error('Error in index testing:', err);
    } finally {
        await mongoose.disconnect();
        console.log('\nDisconnected from MongoDB.');
    }
}

runIndexTests();
