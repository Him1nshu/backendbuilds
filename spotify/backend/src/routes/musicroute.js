const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musiccontrol.js');
const authenticate = require('../middleware/authmiddleware.js');

const multer=require('multer');

const upload=multer({
    storage:multer.memoryStorage()
});

router.post('/add', authenticate, upload.single('music'), musicController.addMusic);
router.post('/album', authenticate, musicController.createAlbum);
router.get('/', musicController.getAllMusics);

module.exports = router;