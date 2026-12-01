const Employee = require('../models/Employee');
// Create Employee 
const CreateEmployee = async(req,res)=>{
    try 
    {
        const Employee = await Employee.create(req.body);
        res.status(201).json({Employee})
    }catch (error){
        res.status(500).jaon({message: error.message})
    }
}; 

//Get Employee 
const GetEmployee = async(req,res)=>{

    try{
const Employee = await Employee.findById(req.params.id);
if(Employee){
    res.json(Employee);

}else 
{
    res.status(404).json({message:'Employee Not Found'})
}
    } catch(error){
res.status(500).json({
    message:error.message
})
    }
};

// Update Employee PUT 

const UpdateEmployee = async (req,res)=>{
    try {
        const Employee = await Employee.findById(req.params.id);
        if(Employee){
Employee.name = req.body.name || Employee.name
Employee.email = req.body.email || Employee.email
Employee.phone = req.body.phone || Employee.phone
Employee.role = req.body.role || Employee.role
Employee.salary = req.body.salary || Employee.salary;
const updatedEmployee = await Employee.save();
res.json(updatedEmployee)
        }else{
            res.status(404).json({message: "Employee Not Found"})

        }
    }
    catch (error){
res.status(400).json({message: error.message});
    }
}
// Delete 
const DeleteEmployee = async (req,res)=>{
    try {
const employee = await Employee.findById(req.params.id)
if(employee) {
await employee.deleteOne();
res.json({message : " Employee Deleted Sucessfully"});
}else{
    res.status(400).json({ message: "Employee Not Found"});
}
    }
    catch(error){
res.status(500).json({ message: error.message })
    }
}

module.exports ={
    CreateEmployee, GetEmployee, UpdateEmployee, DeleteEmployee
}