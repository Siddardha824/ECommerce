const express = require('express');
const router = express.Router();
const HomeController = require('../controllers/homeController');

const homeController = new HomeController();

router.get('/', homeController.renderHomePage.bind(homeController));

module.exports = router;