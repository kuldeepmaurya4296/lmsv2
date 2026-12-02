"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

function CertificateSearch() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [searchTerm, setSearchTerm] = useState(searchParams.get("query") || "");

  // Sync the search term with the URL when it changes
  useEffect(() => {
    setSearchTerm(searchParams.get("query") || "");
  }, [searchParams]);

  function handleSearch(e) {
    e.preventDefault(); // Prevent the default form submission
    const params = new URLSearchParams(searchParams);

    if (searchTerm) {
      params.set("query", searchTerm); // Add or update the query parameter
    } else {
      params.delete("query"); // Remove query parameter if empty
    }

    // Set the page parameter to 1
    params.set("page", "1");

    replace(`${pathname}?${params.toString()}`); // Update the URL without reloading the page
  }

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-2">
      <Input
        className="bg-white shadow-none appearance-none px-3 py-2 rounded-md text-sm dark:bg-gray-950"
        placeholder="Filter by course name"
        type="search"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)} // Update state on input change
      />
      <Button size="sm" variant="outline" type="submit">
        Filter
      </Button>
    </form>
  );
}

export default CertificateSearch;
