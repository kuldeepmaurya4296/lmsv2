import React from "react";
import FetaLogo from "@/components/FetaLogo";

const CertificatePreview = ({ courseName, userName }) => {
  return (
    <div
      className="border-[10px] border-[#F06E38] flex flex-col relative pr-20 pl-20 pt-14 pb-14"
      style={{ boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}
    >
      <FetaLogo />
      <h1 className="text-6xl font-bold uppercase mt-10 font-spartan">
        Certificate
      </h1>
      <h1 className="text-4xl uppercase mt-4 font-bold font-spartan ">
        OF COMPLETION
      </h1>
      <span className="text-xl mt-10 font-poppins text-gray-700 tracking-[1.5px]">
        This certificate is awarded to
      </span>
      <div className="uppercase font-spartan text-[#F06E38] text-5xl mt-8 border-b-2 border-gray-500 pb-5 w-[60%] font-bold">
        {userName}
      </div>
      <div className="w-[60%] pt-3 text-lg font-poppins tracking-[1.5px] text-gray-700">
        For successfully completing <span className='text-lg font-bold uppercase'>{courseName}</span>
        Developed and offered by FETA — Fakhri eCommerce Training Academy
      </div>
      <div className="border-b-2 border-[#F06E38] pb-3 w-[20%] mt-14">
        <img src="/sign.jpg" className="w-full" alt="Signature" />
      </div>
      <div className="flex flex-col">
        <span className="uppercase font-bold font-montserrat text-[#F06E38]">Harshit Goyal</span>
        <span className="text-[10px] font-poppins -mt-1">Director, FETA (Fakhri eCommerce Training Academy)</span>
      </div>
      <div>
        <img src="/robot7.jpeg" className="absolute right-14 w-[350px] bottom-0" alt="Robot" />
      </div>
      <img src="/bg.png" className="absolute top-0 w-full h-full right-0" alt="Background" />
    </div>
  );
};

export default CertificatePreview;
