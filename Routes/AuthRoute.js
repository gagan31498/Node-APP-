const express = require("express");
const router = express.Router();
const {RegisterUser, loginUser} = require("../Controller/AuthController");
router.post('/register', RegisterUser);
router.post('/login',loginUser);
 module.exports = router;