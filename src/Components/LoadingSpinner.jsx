import React from "react";

const LoadingSpinner = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 place-items-center md:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex  flex-col w-full gap-4">
          <div className="skeleton h-75 w-full"></div>
          <div className="skeleton h-4 w-28"></div>
          <div className="skeleton h-4 w-full"></div>
          <div className="skeleton h-4 w-full"></div>
          <div className="skeleton h-4 w-full"></div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSpinner;
