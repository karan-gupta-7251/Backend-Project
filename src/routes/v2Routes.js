const express = require('express');
const router = express.Router();
const v2Controller = require('../controllers/v2Controller');

router.post('/users', v2Controller.createUser);
router.get('/users/:id', v2Controller.getUserById);
router.get('/users', v2Controller.getUsers);
router.delete('/users/:id', v2Controller.deleteUserById);

module.exports = router;