import React from "react";

const States = () => {
  return (
    <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
      <h1 className="text-white font-medium text-3xl text-center p-5">
        Trusted by Millions, Built for You
      </h1>
      <div className="flex flex-col md:flex-row justify-between gap-16 items-center px-50 py-10">
        <div className="text-center ">
          {" "}
          <h3 className="text-white mt-5">Total Downloads</h3>
          <p className="font-extrabold text-[64px] text-white">29.6M</p>
          <p className="text-white">21% more than last month</p>
        </div>
        <div className="text-center">
          <h3 className="text-white">Total Reviews</h3>
          <p className="font-extrabold text-[64px] text-white">906K</p>
          <p className="text-white">46% more than last month</p>
        </div>
        <div className="text-center">
          <h3 className="text-white">Active Apps</h3>
          <p className="font-extrabold text-[64px] text-white">132+</p>
          <p className="text-white">31 more will Launch</p>
        </div>
      </div>
    </div>
  );
};

export default States;
