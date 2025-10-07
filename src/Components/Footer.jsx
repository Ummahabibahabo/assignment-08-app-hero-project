import React from "react";
import logoImg from "../assets/logo.png";
import groupImg from "../assets/Group.png";
import groupImg1 from "../assets/Group (1).png";
import groupImg2 from "../assets/Group (2).png";
const Footer = () => {
  return (
    <div className="bg-black p-5">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-3">
          <img className="max-w-[40px] max-h-[40px]" src={logoImg} alt="" />
          <p className="text-white">HERO.IO</p>
        </div>
        <div>
          <h1 className="text-white font-medium text-[20px] mb-4">
            Social Links
          </h1>
          <div className="flex gap-3 items-center">
            <img src={groupImg} alt="" />
            <img src={groupImg1} alt="" />
            <img src={groupImg2} alt="" />
          </div>
        </div>
      </div>
      <p className="text-center border-t border-white/20 p-6 mt-6">
        <span className="text-white">
          Copyright © 2025 - All right reserved
        </span>
      </p>
    </div>
  );
};

export default Footer;
