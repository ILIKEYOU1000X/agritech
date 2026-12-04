import {Router} from 'express';import {auth,adminOnly} from '../middleware/auth.js';
import farm from '../controllers/farmController.js';import crop from '../controllers/cropController.js';
import product from '../controllers/productController.js';import booking from '../controllers/bookingController.js';
import {stats,users,removeUser} from '../controllers/adminController.js';
import userRoutes from './user.js';
const r=Router();
r.use('/users',userRoutes);
const wrap=(f)=>(q,s,n)=>Promise.resolve(f(q,s,n)).catch(e=>s.status(500).json({message:e.message}));
const resource=(path,c,write=[auth])=>{
  r.get(path,auth,wrap(c.list));r.post(path,...write,wrap(c.create));
  if(c.update){r.put(path+'/:id',...write,wrap(c.update));r.delete(path+'/:id',...write,wrap(c.remove));}
};
resource('/farms',farm);resource('/crops',crop);
resource('/products',product,[auth,adminOnly]);
resource('/bookings',booking);
r.get('/admin/stats',auth,adminOnly,wrap(stats));r.get('/admin/users',auth,adminOnly,wrap(users));r.delete('/admin/users/:id',auth,adminOnly,wrap(removeUser));
export default r;
