import React, { useState } from "react";
import useApps from "../Components/Hooks/useApps";
import AppCard from "../Components/AppCard";
import LoadingSpinner from "../Components/LoadingSpinner";
import SearchIcon from "../assets/assets/Group.png";

const Apps = () => {
  const { apps, loading, error } = useApps();
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false); // for showing loading spinner while typing

  // Handle search input
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setSearching(true);

    // Debounce simulation - 300ms
    setTimeout(() => {
      setSearching(false);
    }, 300);
  };

  // Prepare filtered app list
  const searchTerm = search.trim().toUpperCase();
  const searchedApps = searchTerm
    ? apps.filter((app) => app.title.toUpperCase().includes(searchTerm))
    : apps;

  // === Loading from API ===
  if (loading) return <LoadingSpinner />;

  // === API Error ===
  if (error)
    return (
      <p className="text-center text-red-500 py-10">Failed to load apps.</p>
    );

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Header */}
      <div className="p-5">
        <h1 className="font-bold text-[40px] md:text-[48px] text-center">
          Trending Apps
        </h1>
        <p className="text-center text-[18px] md:text-[20px] text-[#627382] mb-5">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      {/* Search Input & Count */}
      <div className="flex flex-col md:flex-row justify-between items-center px-5 pb-5 gap-3">
        <p className="font-bold text-lg p-5">
          ({searchedApps.length}) App{searchedApps.length !== 1 && "s"} Found
        </p>

        <div className="relative w-full md:w-96">
          <input
            type="search"
            value={search}
            onChange={handleSearch}
            placeholder="Search Apps"
            className="pl-12 pr-4 py-2 border rounded-md w-full bg-white focus:outline-none"
          />
          <img
            src={SearchIcon}
            alt="Search"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
          />
        </div>
      </div>

      {/* Result Section */}
      <div className="px-5 pb-10">
        {searching ? (
          <LoadingSpinner count={4} />
        ) : searchedApps.length === 0 ? (
          <p className="text-center text-gray-500 text-3xl py-10">
            No Apps Found
          </p>
        ) : (
          <div className="grid grid-cols-1 place-items-center md:grid-cols-2 lg:grid-cols-4 gap-4">
            {searchedApps.map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;
