import {useEffect,useState} from 'react';import api from './api.js';
export default function Crud({title,path,fields}){
  const [rows,setRows]=useState([]);const [f,setF]=useState({});const [edit,setEdit]=useState(null);
  const load=()=>api.get(path).then(r=>setRows(r.data));useEffect(()=>{load();},[path]);
  const save=async()=>{edit?await api.put(`${path}/${edit}`,f):await api.post(path,f);setF({});setEdit(null);load();};
  const del=async id=>{await api.delete(`${path}/${id}`);load();};
  const fmt=(v,t)=>t==='date'&&v?String(v).slice(0,10):v??'';
  return(<><div className="card"><h2>{title} List</h2>
    {fields.map(([k,l,t])=><input key={k} type={t||'text'} placeholder={l} value={fmt(f[k],t)} onChange={e=>setF({...f,[k]:e.target.value})}/>)}
    <button className="p" onClick={save}>{edit?'Update':'Add'}</button></div>
    <div className="card"><table><thead><tr><th>#</th>{fields.map(([k,l])=><th key={k}>{l}</th>)}<th/></tr></thead><tbody>
      {rows.map((r,i)=><tr key={r._id}><td>{i+1}</td>{fields.map(([k,,t])=><td key={k}>{fmt(r[k],t)}</td>)}
        <td><button onClick={()=>{setEdit(r._id);setF(r);}}>Edit</button> <button className="d" onClick={()=>del(r._id)}>Delete</button></td></tr>)}
    </tbody></table></div></>);
}
