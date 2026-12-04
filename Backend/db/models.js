import mongoose from 'mongoose';
const {Schema,model}=mongoose;const ref=(m)=>({type:Schema.Types.ObjectId,ref:m});
export const User=model('users',new Schema({username:{type:String,required:true},email:{type:String,required:true,unique:true},password:{type:String,required:true},phone:String,address:String,role:{type:String,enum:['farmer','admin'],default:'farmer'}},{timestamps:true}));
export const Farm=model('farms',new Schema({user:ref('users'),name:{type:String,required:true},location:{type:String,required:true},areaSize:{type:Number,required:true},cropType:String,establishedDate:Date},{timestamps:true}));
export const Crop=model('crops',new Schema({user:ref('users'),name:{type:String,required:true},variety:String,quantity:Number,plantedDate:Date,harvestDate:Date},{timestamps:true}));
export const Product=model('products',new Schema({name:{type:String,required:true},category:String,price:{type:Number,required:true},description:String,image:String},{timestamps:true}));
export const Booking=model('bookings',new Schema({user:ref('users'),product:ref('products'),quantity:{type:Number,default:1},totalAmount:Number,status:{type:String,default:'placed'}},{timestamps:true}));
