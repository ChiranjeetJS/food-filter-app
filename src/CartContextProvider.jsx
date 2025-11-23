import { createContext, useContext, useState } from "react";
import CartContext from "./CartContext";

const CartContextProvider = ({children}) =>{
    const [cartData,setCartData] = useState([])
    const [displayCart,setDisplayCart] = useState(false)
    const contextValue = {
        cartData,
        setCartData,
        displayCart,
        setDisplayCart,
    };
    return <CartContext.Provider value = {contextValue}>
        {children}
    </CartContext.Provider>
}
export default CartContextProvider;