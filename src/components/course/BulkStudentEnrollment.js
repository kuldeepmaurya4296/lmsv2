"use client";
import React, { useState, useRef } from "react";
import BullkStudentTable from "../tables/BullkStudentTable";
import { Button } from "../ui/button";
import AddStudent from "../dialogs/AddStudent";
import { createStudentUsers } from "@/utils/User";
import Papa from "papaparse";
import { useToast } from "@/components/ui/use-toast";
import { ToastAction } from "@/components/ui/toast";
import ManageCourseCategoryCard from "../cards/ManageCourseCategoryCard";
import ManageAssignedTeachersCard from "../cards/ManageAssignedTeachersCard";
import UpdateCategoryCard from "../cards/UpdateCategoryCard";
function BulkStudentEnrollment({
  courseId,
  categories,
  defaultCategory,
  allTeacherData,
}) {
  const [jsonData, setJsonData] = useState([]);
  const [phoneNumbers, setPhoneNumbers] = useState([]);
  const fileInputRef = useRef(null);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPercentage, setLoadingPercentage] = useState(0);

  const handleFileUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // // console.log("all Teachers Data", allTeacherData);

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files) {
      Papa.parse(files[0], {
        download: true,
        header: true,
        complete: (results) => {
          // // console.log("resultas data", results.data);
          const newData = results.data
            .filter((row) => row.PhoneNo !== undefined)
            .map((row) => ({
              name: row.Name,
              phone: row.PhoneNo,
              isSelected: false,
            }));

          // Merge new data with existing data
          const updatedData = [
            ...jsonData,
            ...newData.filter((newItem) => {
              return !jsonData.some(
                (existingItem) => existingItem.phone === newItem.phone
              );
            }),
          ];

          setJsonData(updatedData);
          setSelectedStudents([]);
          setSelectAll(false);

          const phones = updatedData.map((item) => `+91${item.phone}`);
          setPhoneNumbers(phones);
        },
      });
      e.target.value = ""; // Reset the file input value
    }
  };

  const handleEnroll = async () => {
    try {
      if (jsonData.length === 0) {
        toast({
          title: "No students to enroll",
          description: "There are no students in the table to enroll.",
          variant: "default",
          action: <ToastAction altText="Dismiss">Dismiss</ToastAction>,
        });
        return;
      }

      setIsLoading(true);
      const totalPhoneNumbers = jsonData.map(
        (student) => `+91${student.phone}`
      );
      const chunkSize = 100;
      let currentIndex = 0;

      while (currentIndex < totalPhoneNumbers.length) {
        const chunk = totalPhoneNumbers.slice(
          currentIndex,
          currentIndex + chunkSize
        );
        const response = await createStudentUsers(chunk, courseId);
        // console.log(response);
        setLoadingPercentage(
          Math.round(
            ((currentIndex + chunk.length) / totalPhoneNumbers.length) * 100
          )
        );
        currentIndex += chunkSize;
      }

      setIsLoading(false);
      setSelectedStudents([]);
      setSelectAll(false);
      toast({
        title: "Students enrolled successfully!",
        action: <ToastAction altText="Dismiss">Dismiss</ToastAction>,
      });
    } catch (error) {
      setIsLoading(false);
      toast({
        title: "Error enrolling students",
        description: error.message,
        variant: "destructive",
        action: <ToastAction altText="Dismiss">Dismiss</ToastAction>,
      });
      console.error("Error enrolling students:", error);
    }
  };

  const handleSelectStudent = (student) => {
    const updatedData = jsonData.map((item) =>
      item.phone === student.phone
        ? { ...item, isSelected: !item.isSelected }
        : item
    );
    setJsonData(updatedData);
    setSelectedStudents(updatedData.filter((item) => item.isSelected));
  };

  const handleSelectAll = () => {
    const updatedData = jsonData.map((item) => ({
      ...item,
      isSelected: !selectAll,
    }));
    setJsonData(updatedData);
    setSelectedStudents(updatedData.filter((item) => item.isSelected));
    setSelectAll(!selectAll);
  };

  const handleRemoveStudents = () => {
    const updatedData = jsonData.filter((item) => !item.isSelected);
    setJsonData(updatedData);
    setSelectedStudents([]);
    setSelectAll(false);
  };

  const handleAddStudent = (student) => {
    const updatedData = [
      ...jsonData,
      { name: student.name, phone: student.phone, isSelected: false },
    ];
    setJsonData(updatedData);
    setPhoneNumbers([...phoneNumbers, `+91${student.phone}`]);
  };

  return (
    <div className="lg:col-span-3  bg-[#f8fafc] ">
      <div className="flex items-center justify-between px-4 md:px-0 w-full md:w-[97%] ">
        <div className="w-full">
          <h1 className="text-2xl font-bold">Enroll Student</h1>
          <div className="flex gap-4 py-4 flex-wrap">
            <AddStudent onAddStudent={handleAddStudent} />
            <Button
              onClick={handleFileUpload}
              className="px-10 border border-white bg-orange-500"
            >
              Upload CSV
            </Button>
            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
              ref={fileInputRef}
              className="hidden"
            />
            <Button
              onClick={handleEnroll}
              className={`px-10 border border-white bg-orange-500 ${
                jsonData.length > 0 ? "visible" : "invisible"
              }`}
            >
              {isLoading
                ? `Enrolling... (${loadingPercentage}%)`
                : "Enroll Now"}
            </Button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 px-4 lg:grid-cols-3 w-full md:w-[97%] gap-5">
        <div className="lg:col-span-2 h-[90%] scrollbar-none overflow-y-scroll">
          <BullkStudentTable
            studentData={jsonData}
            onSelectStudent={handleSelectStudent}
            onSelectAll={handleSelectAll}
            onRemoveStudents={handleRemoveStudents}
            selectedStudents={selectedStudents}
            selectAll={selectAll}
          />
        </div>
        <div
          className=" lg:col-span-1  lg:-mt-8 mb-5 bg-white rounded-[8px] pt-5 pb-5 gap-10 pl-4 pr-4 lg:pl-8 lg:pr-8 flex flex-col"
          style={{ boxShadow: "0px 2px 2px 0px rgba(0, 0, 0, 0.25);" }}
        >
          <UpdateCategoryCard
            categories={categories}
            courseId={courseId}
            defaultCategory={defaultCategory}
          />
          <ManageAssignedTeachersCard
            allTeacherData={allTeacherData}
            courseId={courseId}
          />
        </div>
      </div>
    </div>
  );
}

export default BulkStudentEnrollment;
