const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    age: { type: Number, required: true },
    hobbies: [{ type: String }],
    bio: { type: String },
    createdAt: { type: Date, default: Date.now }
});



userSchema.index({ name: 1 });


userSchema.index({ email: 1, age: 1 });


userSchema.index({ hobbies: 1 });


userSchema.index({ bio: 'text' });


userSchema.index({ userId: 'hashed' });


userSchema.index({ createdAt: 1 }, { expireAfterSeconds: 31536000 });

const User = mongoose.model('User', userSchema);
module.exports = User;
