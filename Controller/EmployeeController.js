const mongoose = require('mongoose');
const Employee = require('../models/Employee');

// Create Employee
const CreateEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body);
        return res.status(201).json(employee);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Employee with duplicate unique field already exists' });
        }
        const status = error.name === 'ValidationError' ? 400 : 500;
        return res.status(status).json({ message: error.message });
    }
};

// Get Employee
const GetEmployee = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid Employee ID' });
    }

    try {
        const employee = await Employee.findById(req.params.id);
        if (employee) {
            return res.json(employee);
        }
        return res.status(404).json({ message: 'Employee Not Found' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// Update Employee PUT
const UpdateEmployee = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid Employee ID' });
    }

    try {
        const employee = await Employee.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: 'Employee Not Found' });
        }

        const body = req.body || {};
        if (body.emp_id !== undefined) employee.emp_id = body.emp_id;
        if (body.name !== undefined) employee.name = body.name;
        if (body.email !== undefined) employee.email = body.email;
        if (body.phone !== undefined) employee.phone = body.phone;
        if (body.role !== undefined) employee.role = body.role;
        if (body.Join_Date !== undefined) employee.Join_Date = body.Join_Date;
        if (body.Salary !== undefined) {
            employee.Salary = body.Salary;
        } else if (body.salary !== undefined) {
            employee.Salary = body.salary;
        }

        const updatedEmployee = await employee.save();
        return res.json(updatedEmployee);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Duplicate unique field value' });
        }
        return res.status(400).json({ message: error.message });
    }
};

// Delete Employee
const DeleteEmployee = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid Employee ID' });
    }

    try {
        const employee = await Employee.findById(req.params.id);
        if (employee) {
            await employee.deleteOne();
            return res.json({ message: 'Employee Deleted Successfully' });
        }
        return res.status(404).json({ message: 'Employee Not Found' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    CreateEmployee,
    GetEmployee,
    UpdateEmployee,
    DeleteEmployee
};