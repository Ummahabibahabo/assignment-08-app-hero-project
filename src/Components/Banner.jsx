import React from "react";
import BannerImg1 from "../assets/Vector.png";
import BannerImg2 from "../assets/Group copy.png";
import BannerImg3 from "../assets/assets/hero.png";
const Banner = () => {
  const handleGooglePlayClick = () => {
    window.open("https://play.google.com/store/apps", "_blank"); // Play Store URL
  };

  const handleAppStoreClick = () => {
    window.open("https://apps.apple.com/", "_blank"); // App Store URL
  };
  return (
    <section className="bg-[#F5F5F5] flex flex-col items-center relative overflow-hidden ">
      {/* --- Title Section --- */}
      <div className=" px-4 text-center mt-10">
        <h1 className="text-[48px] md:text-[64px] text-[#001931] font-bold ">
          We Build
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]">
            Productive
          </span>{" "}
          Apps
        </h1>

        <p className="text-[#627382] text-lg md:text-2xl mt-6">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br />
          Our goal is to turn your ideas into digital experiences that truly
          make an impact.
        </p>

        {/* --- Buttons --- */}
        <div className="flex justify-center gap-5 mt-10">
          <button
            onClick={handleGooglePlayClick}
            className="px-6 py-3 flex items-center gap-3 rounded-xl border border-gray-300 hover:bg-gray-200 transition-colors duration-200"
          >
            <img src={BannerImg1} alt="Google Play" />
            <span className="text-[18px] font-semibold">Google Play</span>
          </button>

          <button
            onClick={handleAppStoreClick}
            className="px-6 py-3 flex items-center gap-3 rounded-xl border border-gray-300 hover:bg-gray-200 transition-colors duration-200"
          >
            <img src={BannerImg2} alt="App Store" />
            <span className="text-[18px] font-semibold">App Store</span>
          </button>
        </div>
      </div>

      {/* --- Phone Image Section --- */}
      <div className="relative mt-16 z-10">
        <img src={BannerImg3} alt="" />
      </div>
    </section>
  );
};

export default Banner;
