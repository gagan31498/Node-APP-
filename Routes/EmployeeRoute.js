const express = require('express');
const router = express.Router();
const {protect}= require("../MiddleWare/MiddlewareAuth");
const {
   CreateEmployee, GetEmployee, UpdateEmployee, DeleteEmployee
} = require("../Controller/EmployeeController");

router.route('/')
.post(protect, CreateEmployee);

router.route('/:id')
.get(protect, GetEmployee)
.put(protect, UpdateEmployee)
.delete(protect, DeleteEmployee);

module.exports =router;