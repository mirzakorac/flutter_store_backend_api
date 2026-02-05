import express from "express";
import User from "../model/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const authRouter = express.Router();

//signup api endpoint
authRouter.post("/api/signup", async (req, res) => {
    try{
        const {fullName, email, password} = req.body;
        const existingEmail = await User.findOne({email});
        if(existingEmail){
          return res.status(400).json({message: "Email already exists"});
        } else {
           const salt = await bcrypt.genSalt(10);
           const hashedPassword = await bcrypt.hash(password, salt);
           const user =  new User({
              fullName,
              email,
              password: hashedPassword
          });

          await user.save();
          res.json({user})
        }
    } catch (error) {
        res.status(500).json({error:error.message});
    }
})


//signin api endpoint
authRouter.post("/api/signin", async (req, res) => {
    try{
        const {email, password} = req.body;
        const findUser = await User.findOne({email});
        if(!findUser){
            return res.status(400).json({message: "User not found"});
        }else {
          const isMatch =  await bcrypt.compare(password,findUser.password)
            if(isMatch){
                return res.status(400).json({message: "Incorrect password"});
            }else{
               const token = jwt.sign({
                id: findUser._id
               }, "passwordKey")
                
            }
        }

    } catch (error) {

    }
})

export default authRouter;
