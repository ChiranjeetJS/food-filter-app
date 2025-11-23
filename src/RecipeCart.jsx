import recipeData from "./data.js"
import { useMemo, useState } from "react";
export default function RecipeCart({testContext})  {
    console.log(testContext)
    const {cartData,setCartData} = testContext;
        const total = useMemo(() =>{ return cartData.reduce((grandTotal,item) => {return grandTotal + item.quantity * parseInt(item.price.substring(1))},0)},[cartData])
        const tax = (total * 0.1).toFixed(2)
        const finalTotal = (parseFloat(total) + parseFloat(tax)).toFixed(2)
        console.log(total)
        const handleQuantity = (id,type) => {
            setCartData(prevData => prevData.map((recipe) => {
            let newQuantity = recipe.quantity

            if(recipe.id === id){
                if(type === "Add"){
                 newQuantity = newQuantity + 1
                                   return {...recipe,quantity:newQuantity}

                }
                if(type === "Minus"){
                    newQuantity = newQuantity > 0 ? newQuantity - 1 : 0;

                return {...recipe,quantity:newQuantity}

                    
                }
            }
            return recipe
            }))
        }
       


    return(
        
            <div className="outer-div">
                <h2>Your Cart ({cartData.length+ " Items "})</h2>
                {cartData.map((d,idx) => 
                
                <div className="cart-list"> 
                    <div className="cart-item" key={idx}>
                        <img src={d.image}/>
                        <div className="cart-item-details">
                            <span>{d.name}</span>
                            <span>{d.cuisine}</span>
                        </div>
                    </div>
                    <div>
                        <p>{d.price}</p>
                        </div>
                    <div className="cart-buttons">
                        <button onClick={()=> handleQuantity(d.id,"Add")}>+</button>
                        <span>{d.quantity}</span>
                        <button onClick={() => handleQuantity(d.id,"Minus")}>-</button>
                    </div>
                    <div>
                        <p>{d.quantity * d.price.substring(1)}</p>
                        </div>
                </div>
            )}
            <div className="cart-total">
                <div>
                    <p>SubTotal:</p>
                    <p>Tax:</p>
                    <p>Coupon Code:</p>
                    <h3>Total:</h3>
                </div>
                <div>
                    <p>{"$"+total}</p>
                    <p>{"$"+tax}</p>
                    <p>FREE10</p>
                    <h3>{"$"+finalTotal}</h3>
                </div>
                <button>Pay Now!</button>
            </div>
            </div>
    )
}