import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RecipeFilterApp from './FilterREcipe'
import RecipeCart from './RecipeCart'
import CartContext from './CartContext.js'

function App() {
  //const {displayCart} = useContext(CartContext)
  const [displayCart,setDisplayCart] = useState(false)
  const [cartData,setCartData] = useState([])
  const context = {displayCart,setDisplayCart,cartData,setCartData}
  return(
    <div>
    { !displayCart &&    <RecipeFilterApp testContext = {context}/>}
    { displayCart && <RecipeCart testContext = {context}/> }
      </div>
  )
}
  

export default App;
