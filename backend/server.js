const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://onlinefacultystaff_db_user:k828Ji8LL76d9jtV@quick-bite.5cex52d.mongodb.net/quick-bite?appName=quick-bite')
.then(()=>console.log("Connected to Mongo DB "))
.catch(err => console.log(err));

const foodSchema = new mongoose.Schema({
    id:Number,
    name:String,
    price:String,
    image:String,
    desc:String,
});

const orderSchema = new mongoose.Schema({
    name:String,
    qty:Number,
    status : {type:String,default:'Placed'}
});

const foods = mongoose.model('foods',foodSchema);
const orders = mongoose.model('orders',orderSchema);

app.get('/foods',async(req,res)=>{
    const food_ind = await foods.find();
    console.log(food_ind);
    res.json(food_ind);
});

app.post('/orders',async(req,res)=>
{
    try {
        const newOrder = new orders({
            name:req.body.name,
            qty:req.body.qty,
            status:'placed'
        });
        await newOrder.save();
        res.json({message:"Order Placed succesfully"});
        // console.log(newOrder);
    } catch (error) {
        res.json(error);
    }
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})