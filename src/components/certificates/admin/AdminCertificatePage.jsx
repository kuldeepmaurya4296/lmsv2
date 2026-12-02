"use client";
import React, { useRef } from "react";
import FetaLogo from "@/components/FetaLogo";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";

function AdminCertificatePage({ userName, courseName, completionOnDate }) {
  const certificateRef = useRef(null);

  const downloadCertificate = async () => {
    const element = certificateRef.current;
    const opt = {
      margin: 0,
      filename: "certificate.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "landscape" },
    };

    // Dynamically import html2pdf to ensure it only runs on the client side
    const html2pdf = (await import("html2pdf.js")).default;
    html2pdf().from(element).set(opt).save();
  };

  return (
    <main className="flex flex-col justify-center items-center gap-5">
      <div className="bg-[#F06E38] px-8 py-6 text-center w-full rounded-t-lg">
        <h1 className="text-4xl font-bold text-primary-foreground font-spartan">
          Student Certificate
        </h1>
      </div>
      <div className="pl-8 pr-8 flex justify-between w-full mt-5 mb-5">
        <div className=" ">
          <h2 className="text-3xl font-bold"> {userName} Certificate</h2>
          <p className="text-muted-foreground text-lg">
            {userName} successfully completed the {courseName} course.
          </p>
        </div>
        <div className="  flex justify-end ">
          <Button
            className="bg-[#00A14A] text-[16px] py-6 flex gap-4 text-center mt-5"
            onClick={downloadCertificate}
          >
            <DownloadIcon />
            Download Certificate
          </Button>
        </div>
      </div>
      <div
        ref={certificateRef}
        className="border-[10px] border-[#F06E38] w-[297mm] h-[210mm] flex flex-col relative pr-20 pl-20 pt-14 pb-14"
        style={{ boxSizing: "border-box" }}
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
          For successfully completing{" "}
          <span className="text-lg font-bold uppercase">{courseName}</span>
          <br />
          Developed and offered by FETA — Fakhri eCommerce Training Academy
          LTD
        </div>
        <div className="border-b-2 border-[#F06E38] pb-3 w-[20%] mt-14">
          <img src="/sign.jpg" className="w-full" alt="Signature" />
        </div>
        <div className=" flex flex-col">
          <span className="uppercase font-bold font-montserrat text-[#F06E38]">
            Harshit Goyal
          </span>
          <span className="text-[10px] font-poppins -mt-1">
            Director, FETA (Fakhri eCommerce Training Academy)
          </span>
        </div>
        <div>
          <img
            src="/robot7.jpeg"
            className="absolute right-14 w-[350px] bottom-0"
            alt="Robot"
          />
        </div>
        <img
          src="/bg.png"
          className="absolute top-0 w-full h-full right-0"
          alt="Background"
        />
      </div>
      <div className="flex justify-between mb-10 font-montserrat w-full pr-8 pl-8">
        <p className="mt-2 text-muted-foreground">
          Issued by FETA — Fakhri eCommerce Training Academy
        </p>
        <p className="mt-2 text-muted-foreground">
          Completed on{" "}
          {new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          }).format(new Date(completionOnDate))}
        </p>
      </div>
    </main>
  );
}

export default AdminCertificatePage;

function DownloadIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}
