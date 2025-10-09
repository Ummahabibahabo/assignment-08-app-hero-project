import React, { useState } from "react";
import { useParams } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Assets
import downloadIcon from "../assets/assets/icon-downloads.png";
import ratingIcon from "../assets/assets/icon-ratings.png";
import reviewIcon from "../assets/assets/icon-review.png";

// Chart components
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import useApps from "./Hooks/useApps";

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading, error } = useApps();
  const [installed, setInstalled] = useState(false);

  if (loading)
    return <p className="text-center mt-20 text-gray-600">Loading...</p>;

  if (error || !apps.length)
    return (
      <p className="text-center mt-20 text-red-500">Error loading app data.</p>
    );

  // Find specific app by ID
  const app = apps.find((p) => String(p.id) === id);
  if (!app)
    return <p className="text-center mt-20 text-gray-600">App not found</p>;

  const {
    title,
    image,
    downloads,
    ratingAvg,
    companyName,
    reviews,
    description,
    ratings,
  } = app;

  // Handle install button click
  const handleInstall = () => {
    setInstalled(true);
    toast.success("App installed successfully!");
  };

  // Prepare ratings data for chart
  const chartData = ratings.map(({ name, count }) => ({
    name,
    count,
  }));

  const handleInstallationPage = () => {
    const existingList = JSON.parse(localStorage.getItem("appsList"));
    let updatedApps = [];

    if (existingList) {
      // Check duplicate
      const isDuplicate = existingList.some((a) => a.id === app.id);
      if (isDuplicate) {
        alert("Sorry, this app is already installed!");
        return;
      }

      // Add new app to existing list
      updatedApps = [...existingList, app];
    } else {
      // If no existing list, create a new one
      updatedApps = [app];
    }

    // Save updated list
    localStorage.setItem("appsList", JSON.stringify(updatedApps));
  };

  return (
    <div className="bg-white min-h-screen py-10 px-6 md:px-20">
      {/* App Header Section */}
      <div className="rounded-lg p-6 flex flex-col md:flex-row gap-10">
        {/* App Image/Icon */}
        <div className="flex-shrink-0">
          <img
            src={image}
            alt={title}
            className="w-50 object-contain bg-white p-3 rounded-xl border border-gray-200"
          />
        </div>

        {/* App Info */}
        <div className="flex-1 flex flex-col justify-start">
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-500 mt-1">
            Developed by{" "}
            <span className="text-purple-600 font-medium">{companyName}</span>
          </p>
          <hr className="my-8 border-gray-400" />
          {/* Stats Section */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-12 mt-8 text-center">
              {/* Downloads */}
              <div className="flex flex-col items-center">
                <img
                  src={downloadIcon}
                  className="w-6 h-6 mb-1"
                  alt="downloads"
                />
                <p className="text-sm text-gray-500">Downloads</p>
                <p className="text-2xl font-bold text-gray-900">
                  {downloads.toLocaleString()}
                </p>
              </div>

              {/* Ratings */}
              <div className="flex flex-col items-center">
                <img src={ratingIcon} className="w-6 h-6 mb-1" alt="rating" />
                <p className="text-sm text-gray-500">Rating</p>
                <p className="text-2xl font-bold text-gray-900">{ratingAvg}</p>
              </div>

              {/* Reviews */}
              <div className="flex flex-col items-center">
                <img src={reviewIcon} className="w-6 h-6 mb-1" alt="reviews" />
                <p className="text-sm text-gray-500">Reviews</p>
                <p className="text-2xl font-bold text-gray-900">{reviews}</p>
              </div>
            </div>

            {/* Install Button */}
            <button
              onClick={() => {
                handleInstall();
                handleInstallationPage();
              }}
              disabled={installed}
              className={`mt-8 w-fit px-8 py-3 rounded-md font-semibold transition-all duration-300 
              ${
                installed
                  ? "bg-green-500 cursor-not-allowed text-white"
                  : "bg-[#00D390] hover:bg-[#00c285] text-white shadow-sm"
              }`}
            >
              {installed ? "Installed" : "Install Now (291 MB)"}
            </button>
          </div>
        </div>
      </div>

      <hr className="my-8 border-gray-400" />

      {/* Ratings Chart */}
      <div className="px-6 md:px-0">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Ratings</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={[...chartData].reverse()}
            layout="vertical"
            margin={{ left: 50 }}
            barCategoryGap="15%"
          >
            <XAxis type="number" axisLine={false} tickLine={false} />{" "}
            <YAxis
              dataKey="name"
              type="category"
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              formatter={(value) => value.toLocaleString()}
              cursor={{ fill: "transparent" }}
            />
            <Bar
              dataKey="count"
              fill="#FF8811"
              radius={[4, 4, 4, 4]}
              stroke="none"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <hr className="my-8 border-gray-400" />

      {/* Description */}
      <div className="px-6 md:px-0 mt-4">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Description
        </h2>
        <p className="text-gray-700 whitespace-pre-line">{description}</p>
      </div>

      {/* Toast Notification */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default AppDetails;
