import {Booking,Product} from '../db/models.js';
export default{
  list:async(req,res)=>res.json(await Booking.find(req.user.role==='admin'?{}:{user:req.user.id}).populate('product','name price').sort('-createdAt')),
  create:async(req,res)=>{
    const p=await Product.findById(req.body.productId);if(!p)return res.status(404).json({message:'Product not found'});
    const quantity=Math.max(1,Number(req.body.quantity)||1);
    res.status(201).json(await Booking.create({user:req.user.id,product:p._id,quantity,totalAmount:p.price*quantity}));
  }
};
