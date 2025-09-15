const express = require('express');
const router = express.Router();
const v1Controller = require('../controllers/v1Controller');

router.post('/users', v1Controller.createUser);
router.get('/users/:id', v1Controller.getUserById);
router.get('/users', v1Controller.getUsers);
router.delete('/users/:id', v1Controller.deleteUserById);

module.exports = router;