import {useEffect,useState} from 'react';import api from './api.js';import Crud from './Crud.jsx';
export default function Products({user}){
  const [rows,setRows]=useState([]);const [msg,setMsg]=useState('');
  useEffect(()=>{api.get('/products').then(r=>setRows(r.data));},[]);
  const buy=async id=>{await api.post('/bookings',{productId:id,quantity:1});setMsg('Booking berhasil! Lihat di MyBookings.');};
  if(user.role==='admin')return <Crud title="Products" path="/products" fields={[['name','Name'],['category','Category'],['price','Price','number'],['description','Description'],['image','Image URL']]}/>;
  return(<><h2>Products List</h2><p>{msg}</p><div className="grid">{rows.map(p=><div className="card" key={p._id}>
    {p.image&&<img src={p.image} alt="" style={{width:'100%',borderRadius:8}}/>}<h3>{p.name}</h3>
    <p>Category: <b>{p.category}</b><br/>Price: <b>{p.price}</b><br/>{p.description}</p><button className="p" onClick={()=>buy(p._id)}>Buy Now</button></div>)}</div></>);
}
