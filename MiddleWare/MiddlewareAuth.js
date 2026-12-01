const jwt = require ("jsonwebtoken");
const User = require("../models/User")
const protect = async(req,res, next)=>{
    let token ;
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
        try{
            //Get Token
            token = req.headers.authorization.split('')[1];
            // Verify 
            const decoded = jwt.verify(token,process.env.SECRET_JWT)
            // Get User
            req.User =await User.findById(decoded.id).select('-password');
            if(!req.User){
                return res.status(401).json({message: "User Not Found"})
            }
            next();
        }
        catch(error){
console.log(error);
return res.status(401).json({message : "Not Authorized"})
        }
    }
    if(!token){
        return res.status(401).json({message: "Not authorised no token"})
    }
};

module.exports = {protect}