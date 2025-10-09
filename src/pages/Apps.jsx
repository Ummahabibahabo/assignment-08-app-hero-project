import React, { useState } from "react";
import useApps from "../Components/Hooks/useApps";
import AppCard from "../Components/AppCard";
import SearchIcon from "../assets/assets/Group.png";

const Apps = () => {
  const { apps, loading, error } = useApps();
  const [search, setSearch] = useState("");

  const term = search.trim().toLocaleUpperCase();
  const searchedApps = term
    ? apps.filter((app) => app.title.toLocaleUpperCase().includes(term))
    : apps;

  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (error)
    return <p className="text-center text-red-500">Failed to load apps.</p>;

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      <div className="p-5">
        <h1 className="font-bold text-[48px] text-center">Trending Apps</h1>
        <p className="text-center text-[20px] text-[#627382] mb-5">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center px-5 pb-5 gap-3">
        <p className="font-bold text-lg p-5">
          ({searchedApps.length}) Apps Found
        </p>

        <div className="relative w-full md:w-auto">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Apps"
            className="pl-12 pr-10 py-2 border rounded-md w-full bg-white"
          />
          <img
            src={SearchIcon}
            alt="Search"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
          />
        </div>
      </div>

      {searchedApps.length === 0 ? (
        <p className="text-center text-gray-500 text-7xl py-10">
          No Apps Found
        </p>
      ) : (
        <div className="px-5 pb-10 grid grid-cols-1 place-items-center md:grid-cols-2 lg:grid-cols-4 gap-4">
          {searchedApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
