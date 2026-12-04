import {useEffect,useState} from 'react';import api from './api.js';
export default function Bookings(){
  const [rows,setRows]=useState([]);useEffect(()=>{api.get('/bookings').then(r=>setRows(r.data));},[]);
  return(<div className="card"><h2>My Bookings</h2><table><thead><tr><th>ID</th><th>Product</th><th>Date</th><th>Qty</th><th>Total</th><th>Status</th></tr></thead><tbody>
    {rows.map(b=><tr key={b._id}><td>{b._id.slice(-8)}</td><td>{b.product?.name}</td><td>{b.createdAt.slice(0,10)}</td><td>{b.quantity}</td><td>{b.totalAmount}</td><td>{b.status}</td></tr>)}</tbody></table></div>);
}
