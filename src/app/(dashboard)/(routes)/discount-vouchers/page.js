import React, { Suspense } from "react";
import CreateCuponDialouge from "@/components/buttons/CreateCuponDialouge";
import { getAllCoupons } from "@/utils/DiscountCoupan";
import DiscountCouponsTable from "@/components/tables/DiscountCouponsTable";
import Loader from "@/components/Loader/Loader";
import { getCurrentUser } from "@/utils/User";
const Coursepages = async () => {
  const userDb = await getCurrentUser();
  if (userDb?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-500 font-semibold">Unauthorized: Admin access required.</p>
      </div>
    );
  }
  const coupons = await getAllCoupons();

  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
        <h1 className="text-2xl font-bold">Coupons</h1>
        <CreateCuponDialouge />
      </div>
      <div className="overflow-x-auto">
        <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
        <DiscountCouponsTable coupons={coupons} />
        </Suspense>
      </div>
    </div>
  );
};

const CouponsPage = () => {
  return <>
  <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
          <Coursepages />
  </Suspense>
  </>
};

export default CouponsPage;
