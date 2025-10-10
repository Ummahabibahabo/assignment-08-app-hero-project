import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import downloadIcon from "../assets/assets/icon-downloads.png";
import ratingIcon from "../assets/assets/icon-ratings.png";

// Helper Function
const parseDownloads = (downloads) => {
  if (!downloads) return 0;

  let str = downloads.toUpperCase();

  if (str.includes("M")) {
    return parseFloat(str.replace("M", "")) * 1000000;
  } else if (str.includes("K")) {
    return parseFloat(str.replace("K", "")) * 1000;
  } else {
    return parseFloat(str);
  }
};

const Installation = () => {
  const [appsList, setAppsList] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");

  // Load apps from localStorage on mount
  useEffect(() => {
    const savedApps = JSON.parse(localStorage.getItem("appsList"));
    if (savedApps) setAppsList(savedApps);
  }, []);

  // Sorting Logic
  const sortedApps = () => {
    let sorted = [...appsList];
    if (sortOrder === "downloads-asc") {
      sorted.sort(
        (a, b) => parseDownloads(a.downloads) - parseDownloads(b.downloads)
      );
    } else if (sortOrder === "downloads-desc") {
      sorted.sort(
        (a, b) => parseDownloads(b.downloads) - parseDownloads(a.downloads)
      );
    }
    return sorted;
  };

  // App Size function
  const getAppSize = (app) => `${app.size || "Unknown"} MB`;

  return (
    <div className="bg-[#F5F5F5] min-h-screen py-10 px-6 md:px-10 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-[40px] md:text-[48px] font-bold mb-2">
          Your Installed Apps
        </h1>
        <p className="text-[#627382]">
          Manage all the apps you’ve installed from our market
        </p>
      </div>

      {/* Sort Dropdown */}
      <div className="flex justify-between items-center flex-wrap gap-3">
        <h2 className="text-lg font-semibold">
          ({appsList.length} App{appsList.length !== 1 && "s"} Found)
        </h2>

        <select
          className="py-2 px-5 border border-gray-300 rounded-xl bg-white shadow-sm"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="none">Sort by Downloads</option>
          <option value="downloads-asc">Low → High</option>
          <option value="downloads-desc">High → Low</option>
        </select>
      </div>

      {/* Installed Apps List */}
      <div className="space-y-4">
        {sortedApps().map((app) => (
          <div
            key={app.id}
            className="flex items-center justify-between bg-white shadow-lg rounded-lg p-4 gap-4 hover:shadow-xl transition-all"
          >
            {/* App Icon */}
            <div className="w-12 h-12 bg-[#F5F5F5] rounded-lg flex items-center justify-center overflow-hidden">
              <img
                src={app.image}
                alt={app.title}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* App Info */}
            <div className="flex-1 min-w-0">
              <h1 className="text-base font-semibold text-[#001931] truncate">
                {app.title}
              </h1>
              <div className="flex items-center gap-4 text-sm mt-1">
                <div className="flex items-center gap-1 text-[#00D390]">
                  <img src={downloadIcon} className="w-3 h-3" alt="downloads" />
                  <p>{app.downloads}</p>
                </div>
                <div className="flex items-center gap-1 text-[#FF8811]">
                  <img src={ratingIcon} className="w-3 h-3" alt="rating" />
                  <p>{app.ratingAvg}</p>
                </div>
                <p className="text-[#627382]">{getAppSize(app)}</p>
              </div>
            </div>

            {/* Uninstall Button */}
            <button
              className="bg-[#00D390] hover:bg-[#00b07a] text-white font-medium text-sm py-2 px-4 rounded-lg transition-all"
              onClick={() => {
                // Remove from state
                const updated = appsList.filter((item) => item.id !== app.id);
                setAppsList(updated);

                // Update localStorage
                localStorage.setItem("appsList", JSON.stringify(updated));

                // Show toast
                toast.info(`"${app.title}" has been uninstalled.`);
              }}
            >
              Uninstall
            </button>
          </div>
        ))}

        {/* No apps case */}
        {appsList.length === 0 && (
          <p className="text-center text-gray-500 text-[40px] mt-10">
            You haven't installed any apps yet.
          </p>
        )}
      </div>

      {/* Toast container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Installation;
