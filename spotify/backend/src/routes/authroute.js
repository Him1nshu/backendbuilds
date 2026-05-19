const  express = require('express');
const router = express.Router();
const registerController = require('../controllers/authcontrol.js');

router.post('/register', registerController.register);
router.post('/login', registerController.login);
router.post('/logout', registerController.logout);    


module.exports = router;