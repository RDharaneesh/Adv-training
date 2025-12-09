const mongoose=require('mongoose');
const url='mongodb://localhost:27017/mydatabase';
const user=new mongoose.Schemaa({
    name:String,
    age:Number,                 
});
const User=mongoose.model('User',user);
mongoose.connect(url,{useNewUrlParser:true,useUnifiedTopology:true})
.the