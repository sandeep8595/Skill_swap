const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    username:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    avatar:{
        type:String,
        default: "",
    },
    location:{
        type:String,
        default: "",
    },
    bio:{
        type:String,
        default: "",
    },
    skillsOffered:{
        type:[String],
        default: [],
    },
    skillsWanted:{
        type:[String],
        default:[]
    },

    
},
{
    timestamps: true,
  }

)


const userModel = mongoose.model("User",userSchema)

module.exports = userModel;