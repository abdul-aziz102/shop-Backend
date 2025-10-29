import validator from 'validator'
import userModel from "../models/userModel.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const CreateToken = async (id) => {
  return  jwt.sign({id} , process.env.SECRET_KEY);
}

const signUp = async (req,res) => {
    try {
        let {name, email,password} = req.body;
        const exists = await userModel.findOne({email});

        if(exists){
         return   res.json({success:false , message: "email already exists" });
        }
        if(!validator.isEmail(email)){
          return  res.json({success:false , message: "email isnot valid" });
        }
        if(password.length < 8){
          return  res.json({success:false , message: "choose atleast 8-digits stronge password!" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        let newUser = await userModel({
            name,
            email,
            password: hashedPassword
        });

        const user = await newUser.save();

        const token = await  CreateToken(user._id);

        res.json({success: true , token})



    } catch (error) {
       return res.json({success: false , message:error.message})
    }
}

const logIn = async (req,res) => {
   try {
    const {email, password} = req.body;
    
    const user = await userModel.findOne({email});

    if(!user){
     return   res.json({success:false , message: "email doesnot exits" });
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if(isMatch){

      const token = await CreateToken(user._id)
      res.json({success: true , message:token})
    }else{
      res.json({success:false , message:"invalid credentials!"})
    }
   } catch (error) {
     return res.json({success:false , message: error.message});
   }


}

const AdminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.AD_EMAIL &&
      password === process.env.AD_PASS
    ) {
      const token = jwt.sign({ email }, process.env.SECRET_KEY, {
        expiresIn: "1d",
      });

      return res.json({ success: true, token });
    } else {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials!" });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


export {signUp, logIn, AdminLogin}