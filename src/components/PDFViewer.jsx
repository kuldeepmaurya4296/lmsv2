"use client"
import { ArrowLeftIcon, ArrowRightIcon } from "@/app/icons";
import React, { useState, useEffect, useRef } from "react";
import { pdfjs } from "react-pdf";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function PDFViewer({ pdfUrl, className }) {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageWidth, setPageWidth] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const containerRef = useRef(null);

  // Adjust page width based on container size
  useEffect(() => {
    const updatePageWidth = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const newWidth = window.innerWidth < 768 ? containerWidth - 20 : containerWidth - 40;
        setPageWidth(newWidth);
      }
    };

    // Initial width calculation
    updatePageWidth();

    // Recalculate on window resize
    window.addEventListener('resize', updatePageWidth);

    // Cleanup listener
    return () => window.removeEventListener('resize', updatePageWidth);
  }, []);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  const goToPrevPage = () => {
    setPageNumber((prevPageNumber) => Math.max(prevPageNumber - 1, 1));
  };

  const goToNextPage = () => {
    setPageNumber((prevPageNumber) => Math.min(prevPageNumber + 1, numPages));
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const increaseZoom = () => {
    setZoomLevel((prevZoom) => Math.min(prevZoom + 0.1, 2));
  };

  const decreaseZoom = () => {
    setZoomLevel((prevZoom) => Math.max(prevZoom - 0.1, 0.5));
  };

  const isMobile = window.innerWidth < 768;

  return (
    <div 
      ref={containerRef}
      className={`flex flex-col items-center h-[90vh] relative overflow-hidden ${className}`}
    >
      {isMobile && (
        <div className="absolute top-2 right-2 z-50 flex gap-2">
          <button
            onClick={toggleFullScreen}
            className="bg-[#047857] text-white p-2 rounded-full"
          >
            Fullscreen
          </button>
          <button
            onClick={increaseZoom}
            className="bg-[#047857] text-white p-2 rounded-full"
          >
            Zoom In
          </button>
          <button
            onClick={decreaseZoom}
            className="bg-[#047857] text-white p-2 rounded-full"
          >
            Zoom Out
          </button>
        </div>
      )}
      <Document 
        file={pdfUrl} 
        onLoadSuccess={onDocumentLoadSuccess} 
        className='flex justify-center items-center w-full h-full'
      >
        <div className="w-full h-full overflow-auto flex justify-center items-center">
          <Page 
            pageNumber={pageNumber} 
            width={pageWidth * zoomLevel} 
            className='w-full h-auto flex justify-center'
            renderTextLayer={false}
            renderAnnotationLayer={false}
          />
        </div>
      </Document>
      
      <div className="flex gap-2 justify-center items-center mt-4 bottom-14 absolute z-50">
        <button
          onClick={goToPrevPage}
          disabled={pageNumber <= 1}
          className={`text-white p-1 bg-[#047857] shadow-2xl hover:bg-[#286E3A] rounded-full disabled:opacity-50`}
        >
          <ArrowLeftIcon/>
        </button>
        <p className="text-lg text-[#286E3A] font-spartan font-semibold">
          {pageNumber} of {numPages}
        </p>
        <button
          onClick={goToNextPage}
          disabled={pageNumber >= numPages}
          className={`text-white p-1 bg-[#047857] shadow-2xl hover:bg-[#286E3A] rounded-full disabled:opacity-50`}
        >
          <ArrowRightIcon/>
        </button>
      </div>
    </div>
  );
}

export default PDFViewer;
