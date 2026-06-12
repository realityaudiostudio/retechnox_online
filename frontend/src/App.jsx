
import './App.css'
import Home from './pages/Home/Home';
import { Route, Routes ,BrowserRouter } from 'react-router-dom'
import Items from './pages/Items/Items';
import Order from './pages/Order/Order';

function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/items' element={<Items/>}/>
          <Route path='/' element={<Home/>}/>
          <Route path='/orders' element={<Order/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
