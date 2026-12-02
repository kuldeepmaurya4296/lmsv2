import { PlusIcon } from "@radix-ui/react-icons";
import React from "react";

function ManageCourseCategoryCard() {
  return (
    <div
      className=" h-[50%] bg-[#FF9432] p-4 flex flex-col rounded-[8px]"
      style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
    >
      <p className="text-[15px] font-[400] text-white">Course Category</p>
      <input
        type="number"
        className="h-[33px] rounded-[5px] mt-2 outline-none pl-5"
      />
      <div className="flex mt-3 items-center gap-2">
        <PlusIcon />
        <p className="text-[14.24px] font-[400] text-white">Add New category</p>
      </div>
      <div className="flex justify-center itmes-center  mt-20">
        <button
          className="w-[191px] h-[27px] bg-white rounded-[4.45px] flex justify-center items-center"
          style={{
            boxShadow: "0px 3.56px 3.56px 0px rgba(0, 0, 0, 0.25);",
          }}
        >
          <span className="text-[14.24px] font-[400] text-[#454545] text-center -mt-1">
            Update
          </span>
        </button>
      </div>
    </div>
  );
}

export default ManageCourseCategoryCard;
