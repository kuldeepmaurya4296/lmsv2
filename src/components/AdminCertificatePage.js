import React from "react";
import AllCertificatesTable from "@/components/certificates/admin/AllCertificatesTable";
import CertificateSearch from "@/components/certificates/admin/CertificateSearch";
function AdminCertificatePage({ searchParams }) {
  // // console.log(searchParams,"Allcerwfns")
  return (
    <main className="flex-1 p-6 md:p-8 bg-[#f8fafc] min-h-screen">
      <div className="grid gap-8">
        <div>
          <div className="flex flex-col md:flex-row md:items-center space-y-3 md:justify-between">
            <div>
              <h1 className="text-2xl font-bold">Certificates</h1>
              <p className="text-gray-500 dark:text-gray-400">
                View all the certificates earned by students.
              </p>
            </div>
            <CertificateSearch />
          </div>
        </div>
        <div className="border rounded-lg overflow-auto">
          <AllCertificatesTable searchQuery={searchParams} />
        </div>
      </div>
    </main>
  );
}

export default AdminCertificatePage;
