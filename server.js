const express = require('express');
const ConnectDB = require('./DataBase/MongoDB')
const cors = require('cors');
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const dotenv = require('dotenv');
dotenv.config();
const PORT = process.env.PORT || 5000;
ConnectDB();
const app = express();

app.use(cors());
app.use(express.json());
//Routes 
app.use('/api/auth',require("./Routes/AuthRoute"));
app.use('/api/employees', require("./Routes/EmployeeRoute"));
app.use('/api/posts', require("./Routes/PostRoute"));



app.listen(PORT, ()=>{
    console.log(`Server is running at port ${PORT}`);

})