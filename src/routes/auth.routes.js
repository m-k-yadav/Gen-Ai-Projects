const express = require('express');
const {registerController, loginController} = require("../controllers/auth.controller")
const router = express.Router();

//post/register
router.post('/register', registerController);

//post/login
router.post('/login', loginController)

//get/ user[protected]


module.exports = router;
