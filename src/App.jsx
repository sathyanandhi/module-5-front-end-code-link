import { useState } from 'react'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbarpage from './components/Navbar'
import 'bootstrap/dist/css/bootstrap.min.css';
import Register from './pages/Register';
import Home from './pages/Home';
import Login from './pages/Login';
import Userdetail from './pages/Userdetail';
import ProtectedRoute from './components/ProtectedRoute';
import Cart from './pages/Cart';
import { Provider } from 'react-redux';
import { store } from './redux/store'; // Path to your Redux store
import CartItem from './components/CartItem';
import ProductDetail from './pages/ProductDetail';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
    <Provider store={store}>
<BrowserRouter>

<Routes>
 
      <Route path = '/' element={<Home/>}/>
    <Route path = '/register' element={<Register/>}/>
            <Route path='/register/:id' element={<Register/>}/>

        <Route path = '/login' element={<Login/>}/>
          <Route path='/userdetail' element={<ProtectedRoute><Userdetail/></ProtectedRoute>}/>
                      <Route path='/productdetail' element={<ProtectedRoute><ProductDetail/></ProtectedRoute>}/>
        <Route path = '/cartitem' element={<CartItem/>}/>
        <Route path = '/cart' element={<Cart/>}/>

      
          


</Routes>

    </BrowserRouter>
    </Provider>
    </>
  )
}

export default App
