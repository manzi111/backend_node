const express = require('express');
const app = express();
const port = 3000;
const mysql = require('mysql');
app.use(express.json);


const com= mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"mock"
})

com.connect((err)=>{
    if(err){
        console.log('fail')
    }else{
        console.log('successfull')
    }
});





app.get('/',(req,res)=>{
    res.status(200).json({message:"welcome"});
});


app.post('/post',(req,res)=>{
    const{username,email}=req.body;
    const query = 'insrt into mock (username,email) values (?,?)';
    com.query(query,[username,email],(error,result)=>{
        if(err){
            console.log('fail',err);
        }else{
            console.log('data inserted');
        }
    })
});


app.put('/update/id',(req,res)=>{
const {id} = req.params;
const{username,email} = req.body;
const query = 'update mock set username = ? , email = ? where id = ?';
com.query(query,[username,email,id],(error,result)=>{
    if(err){
        console.log('update fail',err);
    }else{
        console.log('update successful');
    }
})
})

app.delete('/delete/id',(req,res)=>{
const {id} = req.params;
const{username,email} = req.body;
const query = 'delete from mock where id =?';
com.query(query,[username,email,id],(error,result)=>{
    if(err){
        console.log('delete fail',err);
    }else{
        console.log('data deleted');
    }
})
})


app.get('/get/id',(req,res)=>{
const {id} = req.params;
const{username,email} = req.body;
const query = 'select * from mock where id = ?';
com.query(query,[username,email,id],(error,result)=>{
    if(err){
        console.log(' fail',err);
    }else{
        console.log(' successful');
    }
})
})



app.listen(port,()=>{
    console.log(`server is running on port(${port})`)
})