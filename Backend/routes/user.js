import {Router} from 'express';import {auth} from '../middleware/auth.js';
import {register,login,profile,updateProfile} from '../controllers/userController.js';
const r=Router();const w=(f)=>(q,s)=>f(q,s).catch(e=>s.status(500).json({message:e.message}));
r.post('/register',w(register));r.post('/login',w(login));r.get('/me',auth,w(profile));r.put('/me',auth,w(updateProfile));
export default r;
