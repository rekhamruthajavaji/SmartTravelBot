const mysql = require("mysql2");

require("dotenv").config();


const connection = mysql.createConnection({

    host:"localhost",
    user:"root",
    password:"12345",
    database:"smart_travel_bot"

});


connection.connect((err)=>{

    if(err){
        console.log("Database Connection Failed",err.message);
    }
    else{
        console.log("MySQL Connected Successfully ✅");
    }

});


module.exports = connection;