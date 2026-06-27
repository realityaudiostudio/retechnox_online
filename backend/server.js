const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const bcrypt = require("bcrypt");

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

const userSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String
});

const User = mongoose.model("users", userSchema);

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

app.post("/register", async(req,res)=>{

    try{

        const hashedPassword = await bcrypt.hash(req.body.password,10);

        const user = new User({
            username:req.body.username,
            email:req.body.email,
            password:hashedPassword
        });

        await user.save();

        res.json({
            message:"User Registered Successfully"
        });

    }
    catch(err){
        res.status(500).json(err);
    }

});

app.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({
                message: "Incorrect Password"
            });
        }

        res.json({
            message: "Login Successful",
            username: user.username
        });

    } catch (err) {
        res.status(500).json(err);
    }

});

app.get("/orders", async (req, res) => {
    try {

        const allOrders = await orders.find();

        res.json(allOrders);

    } catch (err) {

        res.status(500).json({
            message: "Failed to fetch orders",
            error: err.message
        });

    }
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})