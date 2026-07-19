const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Product = require("./models/Product");
const connectDB = require("./config/db");

dotenv.config();


// Database Connection
connectDB();


const importData = async () => {

  try {

    // Clear old data
    await User.deleteMany();
    await Product.deleteMany();


    // Create Admin Password
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(
      "password123",
      salt
    );


    // Create Admin User
    await User.create({

      name: "Admin User",

      email: "admin@shopnest.com",

      password: hashedPassword,

      role: "admin",

      verified: true

    });



    // Products Data
    const products = [

      {
        name: "Wireless Noise Cancelling Headphones",

        description:
        "Immersive sound experience with advanced noise cancellation.",

        price: 299.99,

        category: "Electronics",

        stock: 15,

        imageUrl:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
      },


      {
        name: "Modern Office Chair",

        description:
        "Comfortable chair for home and office use.",

        price: 150,

        category: "Furniture",

        stock: 30,

        imageUrl:
        "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1"
      },


      {
        name: "Professional DSLR Camera",

        description:
        "High quality camera for photography lovers.",

        price: 1199.99,

        category: "Electronics",

        stock: 8,

        imageUrl:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
      },


      {
        name: "Classic White Sneakers",

        description:
        "Comfortable everyday casual sneakers.",

        price: 85,

        category: "Clothing",

        stock: 50,

        imageUrl:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
      }

    ];



    await Product.insertMany(products);
    console.log("Admin Login:");
console.log("Email: admin@shopnest.com");
console.log("Password: password123");

console.log("✅ Data Imported Successfully!");


    console.log("✅ Data Imported Successfully!");

    process.exit();



  } catch(error) {


    console.log(
      `❌ Error: ${error.message}`
    );

    process.exit(1);

  }

};


importData();