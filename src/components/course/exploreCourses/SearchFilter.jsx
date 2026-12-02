'use client'

import React, { useEffect, useState } from "react"
import { SearchIcon2 } from "@/app/icons"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import roboto from "../../../../font"
import { usePathname, useRouter } from "next/navigation"

const SearchFilter = ({ categories }) => {
  const pathname = usePathname()
  const { replace } = useRouter()

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedLevel, setSelectedLevel] = useState("")

  const applyFilters = () => {
    const params = new URLSearchParams()

    if (searchTerm) {
      params.set("search", searchTerm)
    }

    if (selectedCategories.length > 0) {
      params.set("categories", selectedCategories.join(","))
    }

    if (selectedLevel) {
      params.set("level", selectedLevel)
    }

    replace(`${pathname}?${params.toString()}`)
  }

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((cat) => cat !== category)
      } else {
        return [...prev, category]
      }
    })
  }

  const handleLevelChange = (level) => {
    setSelectedLevel((prev) => (prev === level ? "" : level))
  }
  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)

    const params = new URLSearchParams(window.location.search)
    if (value) {
      params.set("search", value)
    } else {
      params.delete("search")
    }

    replace(`${pathname}?${params.toString()}`)
  }
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      applyFilters() // Call the search function when Enter is pressed
    }
  }
  return (
    <div className="relative md:w-[250px] lg:w-[320px] h-full justify-center items-center md:justify-start md:items-start flex flex-col pt-5 ">
      <SearchIcon2 onClick={applyFilters} className="absolute cursor-pointer left-[80%] md:left-[80%] top-[32px] h-6 w-6 md:h-4 md:w-4 lg:h-6 lg:w-6 text-gray-500 dark:text-gray-400 z-10" />
      <Input
            className="pl-6 md:pl-3 lg:pl-6 w-[90%] md:w-full bg-white text-[16px] h-[44px] text-[#494949]"
            placeholder="Search courses or topics..."
            type="search"
            value={searchTerm}
            onChange={handleSearchChange}
            onKeyDown={handleKeyPress}  // Listen for key press (Enter)
          />
      <div
        className={`${roboto.className} md:flex hidden text-[20px] font-[400] text-black mt-3`}
      >
        Search By Filters
      </div>

      {/* Category Filter  */}
      <div className="md:flex hidden flex-col mt-4">
        <span
          className={`${roboto.className} font-[500] text-[16px] text-[#000000]`}
        >
          Category
        </span>
        {categories.map((category, index) => (
          <div key={index} className="flex flex-row gap-2 mt-2.5">
            <input
              type="checkbox"
              className="h-[22px] w-[22px]"
              checked={selectedCategories.includes(category.title)}
              onChange={() => handleCategoryChange(category.title)}
            />
            <span
              className={`${roboto.className} font-[400] text-[15px] text-[#000000]`}
            >
              {category.title}
            </span>
          </div>
        ))}
      </div>

      {/* Level Filter  */}
      <div className="md:flex hidden flex-col mt-7">
        <span
          className={`${roboto.className} font-[500] text-[16px] text-[#000000]`}
        >
          Level
        </span>
        {["Beginner", "Intermediate", "Advance"].map((level) => (
          <div key={level} className="flex flex-row gap-2 mt-2.5">
            <input
              type="checkbox"
              className="h-[22px] w-[22px]"
              checked={selectedLevel === level}
              onChange={() => handleLevelChange(level)}
            />
            <span
              className={`${roboto.className} font-[400] text-[15px] text-[#000000]`}
            >
              {level}
            </span>
          </div>
        ))}
      </div>

      {/* Apply Button */}
      <Button
        className="md:flex hidden mt-6 w-full"
        onClick={applyFilters}
      >
        Apply Filters
      </Button>
    </div>
  )
}

export default SearchFilter