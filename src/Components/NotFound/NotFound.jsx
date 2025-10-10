import React from "react";
import NotFoundImag from "../../assets/assets/error-404.png";
import { Link } from "react-router";
const NotFound = () => {
  return (
    <div className="bg-[#F5F5F5] py-20 w-full mx-auto flex flex-col items-center">
      <img src={NotFoundImag} alt="" />
      <div>
        <h1 className="font-semibold text-[48px]">Oops, page not found!</h1>
        <p className="text-[20px] text-[#627382] mb-6 text-center">
          The page you are looking for is not available.
        </p>
      </div>
      <div>
        <Link
          className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-3 px-5 rounded-xl text-white"
          to="/"
        >
          Go Back!
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
