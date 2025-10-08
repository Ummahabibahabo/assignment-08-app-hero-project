import React from "react";
import Banner from "../Components/Banner";
import States from "../Components/States";
import AppCard from "../Components/AppCard";
import { useLoaderData } from "react-router";

const Home = () => {
  const apps = useLoaderData();
  console.log(apps);
  const featuresApps = apps.slice(0, 8);
  return (
    <div>
      <Banner></Banner>
      <States></States>
      <div className="bg-[#F5F5F5]">
        <h1 className="font-bold text-[48px] text-center">Trending Apps</h1>
        <p className=" text-center text-[20px] text-[#627382] mb-5">
          Explore All Trending Apps on the Market developed by us
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3">
          {featuresApps.map((app) => (
            <AppCard app={app}></AppCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
