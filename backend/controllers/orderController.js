const Order = require("../models/Order");
const User = require("../models/User");
const sendEmail = require("../utils/sendEmail");



// Create Order
const addOrderItems = async (req, res) => {

  try {

    const {
      items,
      totalAmount,
      address,
      paymentId,
      paymentMethod,
      paymentStatus
    } = req.body;


    if (!items || items.length === 0) {

      return res.status(400).json({
        message:"No order items"
      });

    }


    const order = await Order.create({

      userId:req.user._id,

      items,

      totalAmount,

      address,

      paymentId: paymentId || null,

      paymentMethod: paymentMethod || "COD",

      paymentStatus: paymentStatus || "Pending"

    });



    res.status(201).json({

      success:true,

      message:"Order created successfully",

      order

    });


  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};





// Get My Orders
const getMyOrders = async(req,res)=>{


  try{


    const orders = await Order.find({

      userId:req.user._id

    })
    .populate("items.productId");



    res.status(200).json({

      success:true,

      orders

    });



  }catch(error){


    res.status(500).json({

      message:error.message

    });


  }


};







// Admin Get All Orders
const getOrders = async(req,res)=>{


  try{


    const orders = await Order.find({})
    .populate("userId","name email");



    res.status(200).json(orders);



  }catch(error){


    res.status(500).json({

      message:error.message

    });


  }


};







// Update Order Status + Email Notification
const updateOrderStatus = async(req,res)=>{


  try{


    const order = await Order.findById(req.params.id);



    if(!order){

      return res.status(404).json({

        message:"Order not found"

      });

    }




    order.status = req.body.status || order.status;



    const updatedOrder = await order.save();





    // Find User Email

    const user = await User.findById(order.userId);




    if(user){


      await sendEmail(

        user.email,

        "ShopNest Order Status Updated",

`
Hello ${user.name},

Your ShopNest order status has been updated.

Order ID:
${order._id}

New Status:
${order.status}


Thank you for shopping with ShopNest.

Regards,
ShopNest Team
`

      );


    }





    res.json({

      success:true,

      message:"Order status updated and email sent",

      order:updatedOrder

    });





  }catch(error){


    res.status(500).json({

      message:error.message

    });


  }


};






module.exports = {


  addOrderItems,

  getMyOrders,

  getOrders,

  updateOrderStatus

};