const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');


// Get all products
const getProducts = async (req, res) => {
  try {

    const products = await Product.find({});

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};



// Get latest 4 products for Home Page
const getLatestProducts = async (req, res) => {
  try {

    const products = await Product.find({})
      .sort({ _id: -1 })
      .limit(4);


    res.json(products);


  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};



// Get single product
const getProductById = async (req, res) => {

  try {

    const product = await Product.findById(req.params.id);


    if(product){

      res.json(product);

    }else{

      res.status(404).json({
        message:"Product not found"
      });

    }


  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};





// Create Product
const createProduct = async (req, res) => {

  try {


    const {
      name,
      description,
      price,
      category,
      stock

    } = req.body;



    let imageUrl = "";



    if(req.file){

      const result = await cloudinary.uploader.upload(req.file.path);

      imageUrl = result.secure_url;

    }



    const product = new Product({

      name,
      description,
      price,
      category,
      stock,
      imageUrl

    });



    const createdProduct = await product.save();



    res.status(201).json(createdProduct);



  } catch(error){


    res.status(500).json({

      message:error.message

    });


  }

};





// Update Product
const updateProduct = async (req,res)=>{

try{


const product = await Product.findById(req.params.id);



if(!product){

return res.status(404).json({

message:"Product not found"

});

}




product.name = req.body.name || product.name;

product.description = req.body.description || product.description;

product.price = req.body.price || product.price;

product.category = req.body.category || product.category;

product.stock = req.body.stock || product.stock;




if(req.file){

const result = await cloudinary.uploader.upload(req.file.path);

product.imageUrl = result.secure_url;

}




const updatedProduct = await product.save();


res.json(updatedProduct);



}catch(error){


res.status(500).json({

message:error.message

});


}


};





// Delete Product
const deleteProduct = async(req,res)=>{

try{


const product = await Product.findById(req.params.id);



if(product){


await product.deleteOne();


res.json({

message:"Product removed"

});


}else{


res.status(404).json({

message:"Product not found"

});


}



}catch(error){


res.status(500).json({

message:error.message

});


}


};





module.exports = {

getProducts,
getLatestProducts,
getProductById,
createProduct,
updateProduct,
deleteProduct

};