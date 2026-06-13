const path = require('path');

class HomeController {
    // serve the static home page
    renderHomePage(req, res) {
        res.sendFile(path.join(__dirname, '..', 'public', 'home.html'));
    }

    // API handler for /api/.../home
    getHomePage(req, res) {
        res.json({ success: true, message: 'Welcome to API home' });
    }
}

module.exports = HomeController;