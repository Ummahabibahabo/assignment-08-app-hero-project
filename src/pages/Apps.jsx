import React from "react";
import useApps from "../Components/Hooks/useApps";
import AppCard from "../Components/AppCard";

const Apps = () => {
  const [apps, loading, error] = useApps();
  return (
    <div className="bg-[#F5F5F5]">
      <div className="py-7">
        <h1 className="font-bold text-[48px] text-center">Trending Apps</h1>

        <p className=" text-center text-[20px] text-[#627382] mb-5">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div>
        <p>({apps.length} Apps Found)</p>
      </div>
      <div className="grid grid-cols-1 place-items-center md:grid-cols-3">
        {apps.map((app) => (
          <AppCard app={app}></AppCard>
        ))}
      </div>
    </div>
  );
};

export default Apps;
