
import './App.css'
import Footer from './components/Footer';
import Header from './components/Header';
import Search from './components/search';
import Home from './pages/Home';
import {Router,Route, Routes} from 'react-router-dom'
import ProductDetails from './pages/Productdeatils';
import { useState } from 'react';
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cart from './pages/Cart';

const App = ()=>
{

  const [cartitem,setCartitem] = useState([])

  // console.log(cartitem)

  return(
    <div className='app'>
      <ToastContainer theme='dark' position='top-center' />
      <Header  
        cartitem={cartitem}
        setCartitem={setCartitem}
      />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/search' element={<Home />}/>
        <Route path='/product/:id' element={<ProductDetails cartitem={cartitem} setCartitem={setCartitem}/>}  />
        <Route path='/cart' element={<Cart cartitem={cartitem} setCartitem={setCartitem} />} />
      </Routes>
      
      <Footer />
    </div>
  ) 
}

export default App;