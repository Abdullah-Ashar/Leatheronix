const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const sendEmail = require("../utils/sendEmail");


const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "30d",
    }
  );
};



// Register User
const registerUser = async (req, res) => {

  const { name, email, password } = req.body;


  try {

    const existingUser = await User.findOne({ email });


    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }



    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(
      password,
      salt
    );



    const user = await User.create({

      name,

      email,

      password: hashedPassword,

    });



    if (user) {


      const otp = Math.floor(
        100000 + Math.random() * 900000
      ).toString();



      const message = `
Welcome to ShopNest ${name}!

Thank you for registering.

Your OTP is: ${otp}

This OTP is for account verification.
`;



      await sendEmail(
        email,
        "ShopNest Registration OTP",
        message
      );



      return res.status(201).json({

        _id: user._id,

        name: user.name,

        email: user.email,

        role: user.role,

        token: generateToken(user._id),

        message: "User registered and OTP sent"

      });


    }


  } catch(error){

    console.log(error);

    res.status(500).json({

      message:"Server error"

    });

  }

};





// Login User

const loginUser = async(req,res)=>{


const {email,password}=req.body;


try{


const user = await User.findOne({email});


if(
  user &&
  await bcrypt.compare(password,user.password)
){


return res.json({

_id:user._id,

name:user.name,

email:user.email,

role:user.role,

token:generateToken(user._id)

});


}


else{


return res.status(400).json({

message:"Invalid email or password"

});


}



}catch(error){


console.log(error);


res.status(500).json({

message:"Server error"

});


}


};





// Get Users

const getUsers = async(req,res)=>{


try{


const users = await User.find({})
.select("-password");


res.json(users);



}catch(error){


console.log(error);


res.status(500).json({

message:"Server error"

});


}


};




module.exports = {

registerUser,

loginUser,

getUsers

};