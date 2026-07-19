const crypto = require("crypto");


// Create Dummy Payment Order
const createOrder = async (req, res) => {
  try {

    const { amount } = req.body;

    if (!amount) {
      return res.status(400).json({
        message: "Amount is required"
      });
    }


    // Generate fake payment order id
    const paymentOrderId =
      "ORDER_" + Date.now();


    res.status(200).json({

      success: true,

      message: "Payment order created",

      orderId: paymentOrderId,

      amount,

      currency: "PKR",

      status: "created"

    });


  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};




// Verify Dummy Payment
const verifyPayment = async (req, res) => {

  try {

    const {
      orderId,
      paymentId
    } = req.body;


    if (!orderId || !paymentId) {

      return res.status(400).json({
        message:"Payment details missing"
      });

    }


    // Fake verification logic

    const signature =
      crypto
      .createHash("sha256")
      .update(orderId + paymentId)
      .digest("hex");



    res.status(200).json({

      success:true,

      message:"Payment verified successfully",

      orderId,

      paymentId,

      signature,

      paymentStatus:"Paid"

    });



  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};



module.exports={
createOrder,
verifyPayment
};