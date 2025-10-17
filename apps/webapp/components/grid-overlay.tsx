import React from "react";

export const GridOverlay = () => {
  const color = "hsla(0,0%,12%,1)";
  return (
    <div className="flex bottom-0 justify-between absolute top-0 left-0 right-0 ">
        <div className="bg-border w-[1px] grow shrink-0"/>
        <div className="bg-border w-[1px] grow shrink-0"/>
        <div className="bg-border w-[1px] grow shrink-0"/>
        <div className="bg-border w-[1px] grow shrink-0"/>
       <div className="bg-border w-[1px] grow shrink-0"/>
    </div>
  );
};

export default GridOverlay;