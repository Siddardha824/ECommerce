const express = require('express');
const router = express.Router();
const HomeController = require('../controllers/homeController');

const homeController = new HomeController();

router.get('/home', homeController.getHomePage);

module.exports = router;