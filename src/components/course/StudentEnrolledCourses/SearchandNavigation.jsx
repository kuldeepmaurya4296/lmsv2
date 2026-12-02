"use client";
import React, { useState } from "react";
import { SearchIcon } from "@/app/icons";
import { Input } from "@/components/ui/input";
import roboto from "../../../../font";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation"; // Import useRouter and usePathname

const SearchandNavigation = () => {
  const router = useRouter();
  const pathname = usePathname(); // Get the current pathname
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);

    // Update the URL with the search term on input change
    const query = value ? `?search=${encodeURIComponent(value)}` : "";
    router.push(`${pathname}${query}`);
  };

  return (
    <div className="relative mx-7 flex flex-col md:flex-row justify-between items-center pt-5 ">
      <SearchIcon className="absolute left-[90%] md:left-[47%] top-[30px] h-4 w-4 text-gray-500 dark:text-gray-400 z-10" />
      <Input
        className="pl-4 w-full md:w-1/2 bg-white"
        placeholder="Search courses or topics..."
        type="search"
        value={searchTerm}
        onChange={handleSearchChange} // Handle input change
      />
      <div className="flex justify-between md:justify-end md:w-auto  w-full gap-10 md:-mt-2 mt-5 ">
        <span
          className={`${roboto.className} text-[20px] font-[600] text-[#F26728] flex-shrink-0`}
        >
          My Courses
        </span>

        <Link href="/explore-courses">
          <span
            className={`${roboto.className} text-[20px] font-[500] md:mr-7 flex-shrink-0`}
          >
            Explore Courses
          </span>
        </Link>
      </div>
    </div>
  );
};

export default SearchandNavigation;
