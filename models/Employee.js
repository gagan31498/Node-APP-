

const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
    emp_id : {type: String , required: true, unique: true },
    name : {type: String, required : true },
    email: {type: String, required: true, unique : true },
    phone : {type: String, unique: true, sparse: true },
    role: {type: String, required: true },
    Join_Date: { type: Date, required: true },
    Salary: { type: Number }

})
module.exports = mongoose.model('Employee',EmployeeSchema);