import {useState} from 'react';import {Routes,Route,Link,Navigate,useNavigate} from 'react-router-dom';
import Auth from './Auth.jsx';import Home from './Home.jsx';import Crud from './Crud.jsx';import Products from './Products.jsx';import Bookings from './Bookings.jsx';import Admin from './Admin.jsx';
const getUser=()=>{try{return JSON.parse(localStorage.getItem('user'));}catch{return null;}};
export default function App(){
  const [user,setUser]=useState(getUser());const nav=useNavigate();
  const logout=()=>{localStorage.clear();setUser(null);nav('/login');};
  const need=(el,admin)=>!user?<Navigate to="/login"/>:admin&&user.role!=='admin'?<Navigate to="/"/>:el;
  return(<>
    <nav><b>Agri-Tech</b>
      {user?.role==='farmer'&&<><Link to="/">Home</Link><Link to="/products">Products</Link><Link to="/farms">Farms</Link><Link to="/crops">Crops</Link><Link to="/bookings">MyBookings</Link></>}
      {user?.role==='admin'&&<><Link to="/admin">Dashboard</Link><Link to="/products">Products</Link><Link to="/bookings">Bookings</Link></>}
      {user?<button onClick={logout}>Logout</button>:<Link to="/login">Login</Link>}
    </nav><main><Routes>
      <Route path="/login" element={<Auth onAuth={u=>{setUser(u);nav(u.role==='admin'?'/admin':'/');}}/>}/>
      <Route path="/" element={need(user?.role==='admin'?<Navigate to="/admin"/>:<Home/>)}/>
      <Route path="/products" element={need(<Products user={user}/>)}/>
      <Route path="/farms" element={need(<Crud title="Farms" path="/farms" fields={[['name','Farm Name'],['location','Location'],['areaSize','Area (acres)','number'],['cropType','Primary Crop'],['establishedDate','Established','date']]}/>)}/>
      <Route path="/crops" element={need(<Crud title="Crops" path="/crops" fields={[['name','Crop Name'],['variety','Variety'],['quantity','Quantity','number'],['plantedDate','Planted','date'],['harvestDate','Est. Harvest','date']]}/>)}/>
      <Route path="/bookings" element={need(<Bookings/>)}/>
      <Route path="/admin" element={need(<Admin/>,true)}/>
    </Routes></main></>);
}
