import bcrypt from 'bcryptjs';import jwt from 'jsonwebtoken';import {User} from '../db/models.js';
const sign=(u)=>jwt.sign({id:u._id,role:u.role},process.env.JWT_SECRET,{expiresIn:'7d'});
export const register=async(req,res)=>{
  const {username,email,password,phone,address,adminCode}=req.body;
  if(!username||!email||!password)return res.status(400).json({message:'Data tidak lengkap'});
  if(await User.findOne({email}))return res.status(409).json({message:'Email sudah terdaftar'});
  const role=adminCode&&adminCode===process.env.ADMIN_CODE?'admin':'farmer';
  const u=await User.create({username,email,phone,address,role,password:await bcrypt.hash(password,10)});
  res.status(201).json({token:sign(u),user:{id:u._id,username,role}});
};
export const login=async(req,res)=>{
  const u=await User.findOne({email:req.body.email});
  if(!u||!(await bcrypt.compare(req.body.password||'',u.password)))return res.status(401).json({message:'Email/password salah'});
  res.json({token:sign(u),user:{id:u._id,username:u.username,role:u.role}});
};
export const profile=async(req,res)=>res.json(await User.findById(req.user.id).select('-password'));
export const updateProfile=async(req,res)=>{const {username,phone,address}=req.body;res.json(await User.findByIdAndUpdate(req.user.id,{username,phone,address},{new:true}).select('-password'));};
