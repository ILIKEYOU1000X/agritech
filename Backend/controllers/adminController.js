import {User,Farm,Product,Booking} from '../db/models.js';
export const stats=async(_,res)=>res.json({users:await User.countDocuments(),farms:await Farm.countDocuments(),products:await Product.countDocuments(),bookings:await Booking.countDocuments(),recentUsers:await User.find().select('username email').sort('-createdAt').limit(5),recentProducts:await Product.find().sort('-createdAt').limit(5)});
export const users=async(_,res)=>res.json(await User.find().select('-password'));
export const removeUser=async(req,res)=>{await User.findByIdAndDelete(req.params.id);res.json({ok:true});};
