const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Token Generation

const GenerateToken = (id) =>{
    return jwt.sign({id}, process.env.SECRET_JWT, {expiresIn: '3d'});
}

//Register User 

const RegisterUser = async(req,res)=>{
    const { name , user, password, role} = req.body;
try{
const UserExist = await User.findOne({email});
if(UserExist) 
    return res.status(409).json({message:"User Already Exisst"})
const hashedPassword = await bcrypt.hash(password, 11);
const user = await User.create({
    name,
    email,
    password:hashedPassword,
    role: role
});
if(user){
    re.status(201).json({
        _id : user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token:GenerateToken(user._id)
    })
} else {
    res.status(401).json({message:'Invalid User Data'})
}

}
catch(error){
res.status(500).json({message:error.message})
}
};


//Auth User anf Token

const loginUser = async (req,res)=>{
    const {email, password} = req.body;
try {
const user = await User.findOne({email});
 if(user  && (await bcrypt.compare(password, user.password))){
    res.json({
        _id: user._id,
        name:user.name,
        email:user.email,
        role:user.role,
        token: GenerateToken(user_id),
    });

 }
 else{
res.status(401).json({message:'Invalid Password'})
 }
}catch(error){
res.status(500).json({message:error.message})
}
}
module.exports = {RegisterUser,loginUser};
