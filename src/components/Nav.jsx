import React, { useContext, useEffect } from "react";
import { IoFastFoodOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from "../context/UserContext";
import { food_items } from "../Food";
import { useSelector } from "react-redux";

export default function Nav() {
  let { input, setInput, cate, setCate, ShowCart, setShowCart } =
    useContext(dataContext);

  useEffect(() => {
    let newList = food_items.filter((item) =>
      item.food_name.toLowerCase().includes(input)
    );
    setCate(newList);
  }, [input]);

  let items = useSelector((state) => state.cart);

  return (
    <div
      className="w-full h-[100px] flex justify-between
     items-center px-8"
    >
      <div
        className="w-[60px] h-[60px] bg-white flex
      justify-center items-center rounded-md cursor-pointer"
      >
        <IoFastFoodOutline className="w-[30px] h-[30px] text-green-500 shadow-xl" />
      </div>
      <form
        action=""
        className="w-[45%] md:w-[70%] h-[60%] bg-white flex items-center
      px-5 gap-3 rounded-md shadow-md"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <CiSearch className="h-[20px] w-[20px] text-green-500" />
        <input
          type="text"
          placeholder="Search Items..."
          className="w-[100%] text-[15px] md:text-[20px]
        outline-none"
          onChange={(e) => {
            setInput(e.target.value);
          }}
          value={input}
        />
      </form>
      <div
        className="w-[60px] h-[60px] bg-white flex
    justify-center items-center relative cursor-pointer"
        onClick={() => {
          setShowCart(true);
        }}
      >
        <span className="absolute top-0 right-2 text-green-500 font-bold text-[18px]">
          {items.length}
        </span>
        <FiShoppingBag className="w-[30px] h-[30px] text-green-500 shadow-xl" />
      </div>
    </div>
  );
}
