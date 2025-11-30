const mongoose=require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_LOCAL_URL);

const db=mongoose.connection;

db.on('connected',()=>{
    console.log('Database is connected');
});

db.on('error',(error)=>{
    console.log('Something went wrong while connecting to database',error);
});

module.exports=db;