import {useState} from 'react';import api from './api.js';
export default function Auth({onAuth}){
  const [reg,setReg]=useState(false);const [f,setF]=useState({});const [err,setErr]=useState('');
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const submit=async()=>{try{const {data}=await api.post(`/users/${reg?'register':'login'}`,f);
    localStorage.setItem('token',data.token);localStorage.setItem('user',JSON.stringify(data.user));onAuth(data.user);}catch(e){setErr(e.response?.data?.message||'Gagal');}};
  return(<div className="card" style={{maxWidth:380,margin:'auto'}}><h2>{reg?'Create account':'Login to account'}</h2>
    {reg&&<><input placeholder="Username" onChange={set('username')}/><input placeholder="Phone" onChange={set('phone')}/><input placeholder="Admin code (opsional)" onChange={set('adminCode')}/></>}
    <input placeholder="Email" onChange={set('email')}/><input type="password" placeholder="Password" onChange={set('password')}/>
    <p className="err">{err}</p><button className="p" onClick={submit}>{reg?'Sign up':'Log in'}</button>
    <p><a href="#" onClick={e=>{e.preventDefault();setReg(!reg);setErr('');}}>{reg?'Sudah punya akun? Login':'Belum punya akun? Sign up'}</a></p></div>);
}
