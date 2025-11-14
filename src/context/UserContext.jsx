import React, { createContext, useState } from "react";
import { food_items } from "../Food";
export const dataContext = createContext();

export default function UserContext({ children }) {
  let [input, setInput] = useState("");
  let [cate, setCate] = useState(food_items);
  let [showCart, setShowCart] = useState("");
  let data = {
    input,
    setInput,
    cate,
    setCate,
    showCart,
    setShowCart,
  };

  return (
    <div>
      <dataContext.Provider value={data}>{children}</dataContext.Provider>
    </div>
  );
}
