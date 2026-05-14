import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  incByAmmount,
  increment,
} from "../redux/features/counterSlice";

const Counter = () => {
  // to send an action to the store
  const dispatch = useDispatch();
  // to read the value form sender
  const [num, setNum] = useState(0);
  const count = useSelector((state) => state.counter.value);
  return (
    <>
      <div className="">
        <h1 className="flex justify-center font-bold text-xl underline">
          Counter
        </h1>
        <div className="flex justify-center mt-10 gap-20 font-bold text-xl">
          <button
            onClick={() => {
              dispatch(increment());
            }}
            className="p-2 bg-fuchsia-600 rounded-full w-30 active:scale-95"
          >
            Inc
          </button>
          <h1>{count}</h1>
          <button
            onClick={() => {
              dispatch(decrement());
            }}
            className="p-2 bg-fuchsia-600 rounded-full w-30 active:scale-95"
          >
            Dec
          </button>
          <button
            onClick={() => {
              dispatch(incByAmmount(Number(num)));
            }}
            className="p-2 bg-fuchsia-600 rounded-full w-50 active:scale-95"
          >
            Inc-Ammount
          </button>
        </div>
        <input
          className="bg-slate-500 border-2 mt-10 ml-10"
          type="number"
          placeholder="Enter Number"
          onChange={(e) => {
            setNum(e.target.value);
          }}
        />
      </div>
    </>
  );
};

export default Counter;
