const express = require ('express');
const authMiddleWare = require('../middlewares/auth.middleware');
const multer = require('multer');
const {createPostController} = require('../controllers/post.controller')

const upload = multer({storage: multer.memoryStorage()});

const router = express.Router();

/* POST  api/posts [protected]*/
//here authMiddleWare will be my protector
router.post('/', 
    authMiddleWare, 
    upload.single('image'),
    createPostController
);



module.exports = router;