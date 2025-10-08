const express = require ("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const PORT = 4000;

app.use(express.json());
app.use(cors());

mongoose
.connect("mongodb://127.0.0.1:27017/mongoDBsv6")
.then(() => console.log("MongoDB Connected!"))
.catch((err)=>console.log("DB Connection Error:",err));


app.get('/',(req,res)=>{
    res.send("Hello MongoDB");
});

// create schema product
const productSchema = new mongoose.Schema({
    productname:{type:String, required:true},
    price:{type:Number, required:true},
    qty:{type:Number, required:true},
    amount:{type:Number},
    description:{type:String},
    instock:{type:Boolean, default:true},
    create_date:{type:Date, default:Date.now},
    
});
// auto-calulate amount 
productSchema.pre("save", function(next){
    this.amount = this.qty * this.price;
    next();
});
// loop Auto-calculate amount before update
productSchema.pre("insertMany", function(next, docs) {
    docs.forEach((doc) => {
        doc.amount = doc.qty * doc.price;
    });
    next();
});


// create collection or table in mongodb 
const Product = mongoose.model("prod", productSchema);

const products = [
    {
        productname: "coca-cola",
        price: 1.5,
        qty: 100,
        description: "Test soft drink",
    }
];

// Insert all products
Product.insertMany(products)
    .then((docs) => console.log("✅Product Insert Success:", docs.map(doc => doc.toObject())))
    .catch((err) => console.log("❌Product Insert Error:", err));


app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
    
});