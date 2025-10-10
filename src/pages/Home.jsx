import React from "react";
import Banner from "../Components/Banner";
import States from "../Components/States";
import AppCard from "../Components/AppCard";
import { Link } from "react-router";
import useApps from "../Components/Hooks/useApps";
import LoadingSpinner from "../Components/LoadingSpinner";

const Home = () => {
  const { apps, loading } = useApps();
  const featuresApps = apps.slice(0, 8);
  return (
    <div>
      <Banner />
      <States />
      <div className="bg-[#F5F5F5] p-5">
        <div className="py-7">
          <h1 className="font-bold text-[48px] text-center">
            Our All Applications
          </h1>
          <p className="text-center text-[20px] text-[#627382] mb-5">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 place-items-center md:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuresApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        )}

        <div className="bg-[#F5F5F5] flex flex-col items-center">
          <Link
            to="/apps"
            className="py-3 px-6 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white rounded-xl mb-5 hover:scale-105 transition"
          >
            Show All
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Home;
