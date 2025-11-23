import { createContext } from "react";

const CartContext = createContext(
    {
         cartData: [],
  setCartData: () => {},
  displayCart: false,
  setDisplayCart: () => {},
    }
);

export default CartContext;