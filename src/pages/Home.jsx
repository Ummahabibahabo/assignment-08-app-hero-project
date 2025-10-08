import React from "react";
import Banner from "../Components/Banner";
import States from "../Components/States";
import AppCard from "../Components/AppCard";
import { Link } from "react-router";
import useApps from "../Components/Hooks/useApps";

const Home = () => {
  const [apps, loading, error] = useApps();
  const featuresApps = apps.slice(0, 8);
  return (
    <div>
      <Banner></Banner>
      <States></States>
      <div className="bg-[#F5F5F5]">
        <div className="py-7">
          <h1 className="font-bold text-[48px] text-center">
            Our All Applications
          </h1>
          <p className=" text-center text-[20px] text-[#627382] mb-5">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>

        <div className="grid grid-cols-1 place-items-center md:grid-cols-3">
          {featuresApps.map((app) => (
            <AppCard app={app}></AppCard>
          ))}
        </div>
        <div className="bg-[#F5F5F5] flex flex-col items-center">
          <div className=" py-3 px-5  bg-gradient-to-r from-[#632EE3] to-[#9F62F2]  rounded-xl mb-5 ">
            <Link to={"/appsn"}>
              {" "}
              <span className="text-white">Show All</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
