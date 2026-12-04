import {useEffect,useState} from 'react';import api from './api.js';
export default function Admin(){
  const [s,setS]=useState(null);const [users,setUsers]=useState([]);
  const load=()=>{api.get('/admin/stats').then(r=>setS(r.data));api.get('/admin/users').then(r=>setUsers(r.data));};useEffect(load,[]);
  if(!s)return <p>Loading...</p>;const max=Math.max(1,s.users,s.farms,s.products,s.bookings);
  return(<><h2>Admin Dashboard</h2><div className="grid">{[['Users',s.users],['Farms',s.farms],['Products',s.products],['Bookings',s.bookings]].map(([l,v])=>
    <div className="card" key={l}>{l}<h2>{v}</h2><div style={{background:'#16a34a',height:8,width:`${v/max*100}%`,borderRadius:4}}/></div>)}</div>
  <div className="card"><h3>Users</h3><table><tbody>{users.map(u=><tr key={u._id}><td>{u.username}</td><td>{u.email}</td><td>{u.role}</td>
    <td>{u.role!=='admin'&&<button className="d" onClick={async()=>{await api.delete(`/admin/users/${u._id}`);load();}}>Delete</button>}</td></tr>)}</tbody></table></div></>);
}
