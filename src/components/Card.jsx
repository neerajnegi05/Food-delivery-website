import React from "react";
import burger1 from "../assets/burger1.avif";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from "react-redux";
import { AddItem } from "../redux/cartSlice";
import { toast } from "react-toastify";

export default function Card({ name, image, id, price, type }) {
  let dispatch = useDispatch();
  return (
    <div
      className="w-[290px] h-[350px] p-4 bg-white rounded-lg
    flex flex-col gap-3 shadow-lg border-green-300 hover:border-2"
    >
      <div className="w-[100%] h-[50%] overflow-hidden object-cover rounded-lg ">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300 "
        />
      </div>
      <div className="text-lg font-semibold">{name}</div>
      <div className="w-full flex justify-between items-center text-lg font-semibold text-green-500">
        <div>Rs {price}</div>
        <div className="flex justify-center items-center gap-2">
          {type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}
          <span>{type}</span>
        </div>
      </div>
      <button
        className="w-full p-3 mt-4 text-[18px] rounded-lg bg-green-500 text-white font-semibold 
  shadow-md hover:shadow-green-300 hover:shadow-lg hover:bg-green-400 
  transition-all duration-300 cursor-pointer"
        onClick={() => {
          dispatch(
            AddItem({ id: id, name: name, price: price, image: image, qty: 1 })
          );
          toast.success("item aded");
        }}
      >
        Add to dish
      </button>
    </div>
  );
}
