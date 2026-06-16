const mongoose=require('mongoose');


const userSchema=new mongoose.Schema({
    username:{
        type: String,
        required:true,
        unique:true,
        index:true
    },
    name:{
        type:String,
        required: true
    },
    age:{
        type:Number,
        required:true
    },
    sex:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:[true,"Password is require"]
    }

})

const User=mongoose.model("User",userSchema);

module.exports=User;