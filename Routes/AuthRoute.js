const express = require(express);
const router = require.Router();
const {RegisterUser, loginUser} = require("../Controller/AuthController");
router.post('/register', RegisterUser);
router.post('/login',loginUser);
 module.exports = router;