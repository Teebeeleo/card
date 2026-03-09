import React from "react";

const Card = ({ profileCard }) => {
  const { image, title, paragraph, button, icon } = profileCard;
  return (
    <>
      <div className=" bg-[#f1f2eb] w-50 rounded-2xl m-3">
        <div className="flex gap-2">
          <div className="w-10 h-10">
            <img src={image} alt="" />
          </div>
          <div className="">
            <span className=" text-[16px] text-red-500">{title}</span>
            <span className=" text-[10px] text-yellow-400">{paragraph}</span>
            <button className="text-blue-500">{button}</button>
          </div>
          <div>{icon}</div>
        </div>
      </div>
    </>
  );
};

export default Card;
