import React, { useState, useMemo, useContext } from "react";
import recipesData from "./data.js"
import CartContext from "./CartContext.js";
//   {
//     id: 1,
//     name: "Classic Margherita Pizza",
//     cuisine: "Italian",
//     image: "https://cdn.dummyjson.com/recipe-images/1.webp",
//     rating: 4.1,
//     reviewCount: 98,
//   },
//   {
//     id: 2,
//     name: "Vegetarian Stir-Fry",
//     cuisine: "Asian",
//     image: "https://cdn.dummyjson.com/recipe-images/2.webp",
//     rating: 4.7,
//     reviewCount: 26,
//   },
//   {
//     id: 3,
//     name: "Chocolate Chip Cookies",
//     cuisine: "American",
//     image: "https://cdn.dummyjson.com/recipe-images/3.webp",
//     rating: 4.9,
//     reviewCount: 13,
//   },
//   {
//     id: 4,
//     name: "Chicken Alfredo Pasta",
//     cuisine: "Italian",
//     image: "https://cdn.dummyjson.com/recipe-images/4.webp",
//     rating: 4.9,
//     reviewCount: 82,
//   },
//   {
//     id: 5,
//     name: "Mango Salsa Chicken",
//     cuisine: "Mexican",
//     image: "https://cdn.dummyjson.com/recipe-images/5.webp",
//     rating: 4.9,
//     reviewCount: 63,
//   },
//   {
//     id: 6,
//     name: "Quinoa Salad with Avocado",
//     cuisine: "Mediterranean",
//     image: "https://cdn.dummyjson.com/recipe-images/6.webp",
//     rating: 4.4,
//     reviewCount: 59,
//   },
//   {
//     id: 7,
//     name: "Tomato Basil Bruschetta",
//     cuisine: "Italian",
//     image: "https://cdn.dummyjson.com/recipe-images/7.webp",
//     rating: 4.7,
//     reviewCount: 95,
//   },
//   {
//     id: 8,
//     name: "Beef and Broccoli Stir-Fry",
//     cuisine: "Asian",
//     image: "https://cdn.dummyjson.com/recipe-images/8.webp",
//     rating: 4.7,
//     reviewCount: 58,
//   },
//   {
//     id: 9,
//     name: "Caprese Salad",
//     cuisine: "Italian",
//     image: "https://cdn.dummyjson.com/recipe-images/9.webp",
//     rating: 4.6,
//     reviewCount: 82,
//   },
//   {
//     id: 10,
//     name: "Shrimp Scampi Pasta",
//     cuisine: "Italian",
//     image: "https://cdn.dummyjson.com/recipe-images/10.webp",
//     rating: 4.3,
//     reviewCount: 5,
//   },
// ];

const RecipeFilterApp = ({testContext}) => {
  const {setDisplayCart,setCartData,cartData} = testContext
  const recipeData = recipesData;
  const [count, setCount] = useState(0);
  const [rating, setRating] = useState(4.0);
  //  const [displayData, setData] = useState(data);
  const displayData = useMemo(() => {
    return recipeData.filter((d) => d.rating >= rating);
  }, [rating]);
  const recipeCount = displayData.length;

  const sum = useMemo(() => {
    return displayData.reduce((cr, data) => cr + data.rating, 0);
  }, [displayData]);
  const avgRating = (sum / recipeCount).toFixed(2);
  //const {setDisplayCart} = useContext(CartContext);
  const handleChange = (e) => {
    let strVal = e.target.value;
    strVal = strVal.substring(0, 3);
    let val = parseFloat(strVal);
    setRating(val);

    console.log(sum);
    setCount(0);
  };
  const addToCart = (data) => {
   setCartData((prev) => [...prev,data])

  }
  return (
    <div className="parent-div">
      <h1>🍽️ Recipe Explorer</h1>
      <div className="outer-div-recipe">
        <div className="inner-div">
          <span>Filter by Rating</span>
          <select onChange={(e) => handleChange(e)}>
            <option>4.0+</option>
            <option>4.3+</option>
            <option>4.7+</option>
            <option>4.9+</option>
          </select>

        </div>
        <div>
         <button onClick={() => setDisplayCart(true)}>{cartData.length+" Items "}</button>
</div>
        <div>
         
        </div>
      </div>
      <div className="rating-div">
        <h3>
          Average Rating: {avgRating}({recipeCount} recipes)
        </h3>
      </div>
      <div className="recipe-list-container">
        {displayData.map((recipe, idx) => (
          <div key={idx} className="recipe-list">
            <img src={recipe.image}></img>
            <h6>{recipe.name}</h6>
            <span>Cuisine: {recipe.cuisine}</span>
            <span>
              Rating: {recipe.rating}({recipe.reviewCount} reviews)
            </span>
            <button onClick={() => addToCart(recipe)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeFilterApp;
