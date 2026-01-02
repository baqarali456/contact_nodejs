import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    Name:{
        type:String,
        required:[true,"Name is Required"]
    },
    Email:{
        type:String,
        required:[true,"Email is Required"],
    },
    Phone:{
        type:String,
        required:[true,"Phone is Required"],
        minlength:10
    },
    Message:{
        type:String,
    }
},{timestamps:true})

export const Contact = mongoose.model('Contact',contactSchema);