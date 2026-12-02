import React from "react";
import { Card } from "../ui/card";

function AdminHomeInfoCards({ index, title, value, text }) {
  return (  
    <Card
      key={index}
      className={`h-[94.77px] flex flex-col md:h-[120px]  rounded-[8px] justify-center items-center md:justify-start md:items-start pt-2 pl-4 pr-4 pb-1  bg-[#047857] text-white ${
        index === 0
          ? "col-span-2 md:col-span-1 md:justify-self-start justify-self-center w-1/2 md:w-full"
          : ""
      } ${index > 0 && index <= 2 ? "col-span-1" : ""} ${
        index > 2 ? "col-span-1 " : ""
      }`}
    >
      <div className="text-[0.93rem] md:text-[1.25rem] mt-1 md:mt-0 text-center md:text-start">
        {title}
      </div>
      <div className="text-[1.4rem] md:text-[2rem] font-bold text-center md:text-start">
        {value}
      </div>
      <div className="md:flex-grow border-t border-white hidden"></div>
      {/* <span className="text-[0.687rem] hidden md:flex">{text}</span> */}
    </Card>
  );
}

export default AdminHomeInfoCards;
