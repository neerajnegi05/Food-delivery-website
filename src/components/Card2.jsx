import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { DecrementQty, IncrementQty, RemoveItem } from "../redux/cartSlice";

function Card2({ name, id, price, image, qty }) {
  let dispatch = useDispatch();
  return (
    <div className="w-full h-[140px] bg-white rounded-2xl shadow-xl flex justify-between items-center p-4 hover:shadow-2xl transition-all duration-300">
      <div className="flex items-center w-[65%] gap-4 h-full">
        <div className="w-[40%] h-full rounded-xl overflow-hidden shadow-md">
          <img
            src={image}
            alt="Pasta"
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          />
        </div>
        <div className="flex flex-col justify-between w-[60%] h-full bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl pt-5 shadow-inner">
          <h1 className="text-[15px] font-bold text-green-600 text-center">
            {name}
          </h1>
          <div className="flex items-center justify-center gap-4 bg-white border border-green-200 rounded-lg shadow-sm px-3 py-1">
            <button
              onClick={() => {
                qty > 1 ? dispatch(DecrementQty(id)) : 1;
              }}
              className="w-8 h-8 flex items-center justify-center text-xl font-bold text-green-500 border border-green-300 rounded-lg bg-gray-50 hover:bg-green-100 active:scale-90 transition-all duration-200"
            >
              −
            </button>
            <span className="text-lg font-semibold text-gray-700 select-none">
              {qty}
            </span>
            <button
              onClick={() => dispatch(IncrementQty(id))}
              className="w-8 h-8 flex items-center justify-center text-xl font-bold text-green-500 border border-green-300 rounded-lg bg-gray-50 hover:bg-green-100 active:scale-90 transition-all duration-200"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between items-end h-full py-1">
        <span className="text-green-600 font-bold text-lg">Rs {price}</span>
        <RiDeleteBin6Line
          onClick={() => dispatch(RemoveItem(id))}
          className="text-2xl text-red-500 hover:text-red-600 cursor-pointer transition-all duration-200"
        />
      </div>
    </div>
  );
}

export default Card2;
