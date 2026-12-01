const express = require('express');
const connectDB = require('./DataBase/DB')
const cors = require('cors');
const PORT = process.env.PORT ;
const dotenv = require('dotenv');
dotenv.config();

connectDB();
const app = express();

app.use(cors());
app.use(express.json());
//Routes 
app.use('/api/auth',require("./Routes/AuthRoute"));
app.use('/api/employees', require("./Routes/EmployeeRoute"));



app.listen(PORT, ()=>{
    console.log(`Server is running at port ${PORT}`);

})