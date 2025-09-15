const userService = require('../services/userService');
const { isPhoneNumberValid } = require('../utils/validation');

exports.createUser = (req, res) => {
    const { id, password } = req.body;
    
    if (!id || !password) {
        return res.status(400).json({ error: 'Missing required fields: id and password' });
    }

    if (!isPhoneNumberValid(id)) {
        return res.status(400).json({ error: 'Invalid phone number format for ID' });
    }

    const newUser = userService.create(id, password);
    if (!newUser) {
        return res.status(409).json({ error: 'User with this phone number already exists' });
    }

    res.status(201).json({ message: 'User created successfully', user: newUser });
};

exports.getUsers = (req, res) => {
    const users = userService.getAll();
    res.status(200).json({ users });
};

exports.getUserById = (req, res) => {
    const { id } = req.params;
    
    const user = userService.getById(id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ user });
};

exports.deleteUserById = (req, res) => {
    const { id } = req.params;

    const isDeleted = userService.deleteById(id);
    if (!isDeleted) {
        return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ message: 'User deleted successfully' });
};