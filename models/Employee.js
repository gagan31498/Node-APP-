

const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
    emp_id : {type: String , required: true, unique: true },
    name : {type: String, required : true },
    email: {type: String, required: true, unique : true },
    phone : {type: String, unique: true },
    role: {type: String, require: true },
    Join_Date: { type: Date, require : true },
    Salary: { type:Number}

})
module.exports = mongoose.model('Employee',EmployeeSchema);