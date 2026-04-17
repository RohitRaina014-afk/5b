const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');


router.get('/users/search/name', userController.searchByName);
router.get('/users/search/email-age', userController.filterByEmailAndAge);
router.get('/users/search/hobbies', userController.findByHobbies);
router.get('/users/search/bio', userController.searchBioText);


router.post('/users', userController.createUser);
router.get('/users', userController.getUsers);
router.put('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

module.exports = router;
