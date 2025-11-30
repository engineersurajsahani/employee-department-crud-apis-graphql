const mongoose=require('mongoose');
require('dotenv').config();

mongoose.connect('mongodb+srv://grandtable68_db_user:elevatecoders@cluster0.udvgvoe.mongodb.net/?appName=Cluster0');

const db=mongoose.connection;

db.on('connected',()=>{
    console.log('Database is connected');
});

db.on('error',(error)=>{
    console.log('Something went wrong while connecting to database',error);
});

module.exports=db;