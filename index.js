import express from "express";
import cors from "cors"
import { connectDB } from "./src/db/db.js";
import { Contact } from "./src/models/contact.model.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json({limit:"16kb",extended:true}));
app.use(cors(
    {
        origin:process.env.ORIGIN,
        credentials:true,
    }
))

app.get("/",(req,res)=>{
    res.status(200).json({message:"API is working fine"});
})

app.post("/create-contact",async(req,res)=>{
   try {
    const {Name,Email,Phone,Message} = req.body;
    console.log(req.body);
 
    if(!Name?.trim() || !Email?.trim() || !Phone?.trim()){
     return res.status(400).json({message:"All fields are required"});
    }
 
 
   const contact = await Contact.create({
      Name,
      Email,
      Phone,
      Message,
    })
 
     return res.status(201).json({message:"Contact created successfully",contact});
   } catch (error) {
      return res.status(500).json({message:"Server Error",error:error.message});
   }

})

app.get("/contacts",async(req,res)=>{
    try{
        const contacts = await Contact.find()
        return res.status(200).json({contacts});
    }catch(error){
        return res.status(500).json({message:"Server Error",error:error.message});
    }
})



connectDB()
.then(()=>{
      app.listen(PORT,()=>{
        console.log(`Server is running on PORT ${PORT}`);
      })   
})
.catch((error)=>{
    console.log("Failed to connect to DB, server not started",error);
    process.exit(1);
})
;