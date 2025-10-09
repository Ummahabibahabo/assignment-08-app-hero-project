import React from "react";
import iconImg from "../assets/assets/icon-downloads.png";
import starIconImag from "../assets/assets/icon-ratings.png";
import { Link } from "react-router";
const AppCard = ({ app }) => {
  const { title, image, downloads, ratingAvg, id } = app;
  console.log(app);
  return (
    <Link to={`/appDetails/${id}`}>
      <div className="card bg-base-100 w-80 shadow-sm mb-5 hover:scale-105 transition case-in-out ">
        <figure className="p-5   ">
          <div className="overflow-hidden rounded-xl ">
            <img className="w-full object-cover h-75" src={image} alt="" />
          </div>
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
        </div>
        <div className="flex justify-between items-center p-5">
          <p className="flex items-center gap-2 px-4 py-2 bg-[#F1F5E8] rounded-xl">
            <span>
              <img
                className="max-w-[15px] max-h-[15px] text-[#00D390]"
                src={iconImg}
                alt=""
              />
            </span>
            <span className="text-[#00D390]">{downloads}</span>
          </p>
          <p className="flex items-center gap-2 px-4 py-2 bg-[#FFF0E1] rounded-xl">
            {" "}
            <span>
              <img
                className="max-w-[15px] max-h-[15px]"
                src={starIconImag}
                alt=""
              />
            </span>
            <span className="text-[#FF8811]">{ratingAvg}</span>
          </p>
        </div>
      </div>
    </Link>
  );
};

export default AppCard;
