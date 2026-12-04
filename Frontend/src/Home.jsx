import {useEffect,useState} from 'react';import axios from 'axios';
const KEY=import.meta.env.VITE_OWM_KEY;const URL='https://api.openweathermap.org/data/2.5/weather';
export default function Home(){
  const [w,setW]=useState(null);const [city,setCity]=useState('');const [err,setErr]=useState('');
  const get=async(params)=>{try{setErr('');const {data}=await axios.get(URL,{params:{...params,appid:KEY,units:'metric'}});setW(data);}catch{setErr('Cuaca tidak ditemukan / API key belum diisi');}};
  useEffect(()=>{navigator.geolocation?.getCurrentPosition(p=>get({lat:p.coords.latitude,lon:p.coords.longitude}),()=>get({q:'Jakarta'}));},[]);
  return(<div className="card"><h2>Weather Forecast</h2>
    <input placeholder="Nama kota" value={city} onChange={e=>setCity(e.target.value)} onKeyDown={e=>e.key==='Enter'&&get({q:city})}/><button className="p" onClick={()=>get({q:city})}>Search</button>
    <p className="err">{err}</p>
    {w&&<><h3>{w.name}, {w.sys?.country} — {w.weather[0].description} <img alt="" src={`https://openweathermap.org/img/wn/${w.weather[0].icon}.png`}/></h3>
    <div className="grid"><div className="card">Temperature<br/><b>{w.main.temp}°C</b></div><div className="card">Humidity<br/><b>{w.main.humidity}%</b></div><div className="card">Wind Speed<br/><b>{w.wind.speed} m/s</b></div><div className="card">Pressure<br/><b>{w.main.pressure} hPa</b></div></div></>}</div>);
}
