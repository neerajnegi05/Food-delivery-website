import React, { useContext } from "react";
import Nav from "../components/Nav";
import categories from "../Category";
import Card from "../components/Card";
import { food_items } from "../Food";
import { dataContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";
import Card2 from "../components/Card2";
import { useSelector } from "react-redux";
import { SiToptal } from "react-icons/si";
import { toast } from "react-toastify";

function Home() {
  const { cate, setCate, input, showCart, setShowCart } =
    useContext(dataContext);

  function filter(category) {
    if (category === "All") {
      setCate(food_items);
    } else {
      let newList = food_items.filter(
        (item) => item.food_category === category
      );
      setCate(newList);
    }
  }

  let items = useSelector((state) => state.cart);

  let subtotal = items.reduce(
    (total, item) => total + item.qty * item.price,
    0
  ); //o is initial state
  let deliveryFee = 20;
  let taxes = (subtotal * 0.05) / 100;

  let total = Math.floor(subtotal + deliveryFee + taxes);
  return (
    <div className="bg-slate-200 w-full min-h-screen">
      <Nav />
      {!input ? (
        <div
          className="flex flex-wrap justify-center items-center
       gap-5  w-[100%]"
        >
          {categories.map((item) => {
            return (
              <div
                key={item.id}
                className="flex flex-col justify-center items-center w-[120px] h-[140px]
            text-[20px] p-8 font-sans bg-white rounded-md shadow-xl
             hover:bg-green-200 cursor-pointer transition-all duration-300 "
                onClick={() => filter(item.name)}
              >
                {item.icon}
                {item.name}
              </div>
            );
          })}
        </div>
      ) : null}
      <div
        className=" w-full flex flex-wrap justify-center items-center
      gap-5 pt-8 px-5 pb-8"
      >
        {cate.length > 1 ? (
          cate.map((item) => (
            <Card
              key={item.id}
              id={item.id}
              name={item.food_name}
              price={item.price}
              type={item.food_type}
              image={item.food_image}
            />
          ))
        ) : (
          <div className="text-center text-2xl text-green-500 font-semibold pt-5">
            No dish found
          </div>
        )}
      </div>
      <div
        className={`w-full h-full md:w-[35vw] h-[100%] flex flex-col items-center top-0 right-0 fixed 
    shadow-xl p-5 bg-white transition-all duration-500 
    ${showCart ? "translate-x-0" : "translate-x-full"} `}
      >
        <header className="w-[100%] flex  items-center justify-between">
          <span className="text-[18px] text-green-500 font-semibold">
            Order items
          </span>
          <RxCross2
            className="text-[20px] text-red-500 font-semibold cursor-pointer hover:text-gray-500"
            onClick={() => setShowCart(false)}
          />
        </header>
        {items.length > 0 ? (
          <>
            <div className="mt-8 flex flex-col gap-5 overflow-y-auto max-h-[80vh] pr-2">
              {items.map((item) => (
                <Card2
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  qty={item.qty}
                />
              ))}
            </div>
            <div className="w-full border-t-2 border-b-2 border-gray-600 mt-4 flex flex-col p-5 gap-2 font-semibold text-lg">
              <div className="w-full flex justify-between ">
                <span className="text-lg text-gray-600">Subtotal</span>
                <span className="text-green-400 ">Rs {subtotal}/-</span>
              </div>
              <div className="w-full flex justify-between">
                <span className="text-lg text-gray-600">Delivery Fee</span>
                <span className="text-green-400">Rs {deliveryFee}/-</span>
              </div>
              <div className="w-full flex justify-between">
                <span className="text-lg text-gray-600">Taxes (0.05%)</span>
                <span className="text-green-400 ">Rs {taxes.toFixed(2)}/-</span>
              </div>
            </div>
            <div className="w-full flex justify-between font-semibold shadow-md shadow-gray-200 text-lg">
              <span className="text-lg text-gray-600">Total</span>
              <span className="text-green-400 ">Rs {total}/-</span>
            </div>
            <button
              className="w-[60%] p-3 mt-4 text-[18px] rounded-lg bg-green-500 text-white font-semibold 
  shadow-md hover:shadow-green-300 hover:shadow-lg hover:bg-green-400 
  transition-all duration-300 cursor-pointer" onClick={()=>{toast.success("order placed");}}
            >
              Place order
            </button>
          </>
        ) : (
          <div className="text-center text-2xl text-green-500 font-semibold pt-5">
            Empty Cart
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
