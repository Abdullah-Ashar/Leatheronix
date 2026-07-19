const express = require('express');

const {
  getProducts,
  getLatestProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');


const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const multer = require('multer');

const upload = multer({
  dest: 'uploads/'
});


const router = express.Router();



// Home page latest products
router.get('/latest', getLatestProducts);



// All products + Create product
router.route('/')
.get(getProducts)
.post(
  protect,
  admin,
  upload.single('image'),
  createProduct
);



// Single product + Update + Delete
router.route('/:id')
.get(getProductById)
.put(
  protect,
  admin,
  upload.single('image'),
  updateProduct
)
.delete(
  protect,
  admin,
  deleteProduct
);



module.exports = router;