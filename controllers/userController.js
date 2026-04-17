const User = require('../models/User');


exports.createUser = async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};


exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};




exports.searchByName = async (req, res) => {
    try {
        const { name } = req.query;
        // Using exact match or regex
        const query = name ? { name: new RegExp(name, 'i') } : {};
        const users = await User.find(query);
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.filterByEmailAndAge = async (req, res) => {
    try {
        const { email, age } = req.query;
        const query = {};
        if (email) query.email = email;
        if (age) query.age = Number(age);
        const users = await User.find(query);
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.findByHobbies = async (req, res) => {
    try {
        const { hobby } = req.query;
        const query = hobby ? { hobbies: hobby } : {};
        const users = await User.find(query);
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.searchBioText = async (req, res) => {
    try {
        const { text } = req.query;
        if (!text) return res.status(400).json({ error: 'Search text is required' });
        const users = await User.find({ $text: { $search: text } });
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
