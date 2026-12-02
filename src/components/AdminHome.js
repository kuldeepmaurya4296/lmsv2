import { Card } from "@/components/ui/card";
import AdminHomeCourseCard from "./AdminHomeCourseCard";
import AdminHomeInfoCards from "./cards/AdminHomeInfoCards";
import CoursesPurchased from "./graphs/CoursesPurchased";
import BarChart from "./studentBarChart/barChart";
import Image from "next/image";
// import { getTotalNumberOfStudents } from "@/utils/User";
import {
  getTotalNumberOfStudents,
  getTotalNumberOfStudentsEnrolled,
} from "@/utils/User";
import {
  getTotalNumberOfCourses,
  getTop6CoursesByEnrollment,
  getTotalNumberOfPublishedCourses,
} from "@/utils/Course";
import {
  countTotalCertificatesGenerated,
  getLastFiveYearsPurchases,
  getMonthlyPurchases,
  getMonthlyRevenue,
  getWeeklyPurchases,
  getWeeklyRevenue,
  getYearlyRevenue,
} from "@/utils/Purchase";
import Link from "next/link";
import { Suspense } from "react";
import Loader from "./Loader/Loader";
async function AdminHomePage({revenueTimeline,coursePurchased}) {
  const timeline = revenueTimeline || "monthly";
  const coursePurchasedtimeline = coursePurchased || "monthly";
  let revenueGenerated=null
  let coursesPurchaseddata=null 
  if (timeline === "monthly") {
    revenueGenerated = await getMonthlyRevenue();
  } else if (timeline === "yearly") {
    revenueGenerated = await getYearlyRevenue();
  }

  if (coursePurchasedtimeline === "monthly") {
    coursesPurchaseddata = await getMonthlyPurchases();
  } else if (coursePurchasedtimeline === "yearly") {
    coursesPurchaseddata = await getLastFiveYearsPurchases();
  }
  const totalStudents = await getTotalNumberOfStudents();
  const liveStudents = await getTotalNumberOfStudentsEnrolled();
  const totalCourses = await getTotalNumberOfCourses();
  const liveCourses = await getTotalNumberOfPublishedCourses();
  const mostPopularCourses = await getTop6CoursesByEnrollment();
  const totalCertificateGenerated = await countTotalCertificatesGenerated();
  // // console.log(revenueGenerated, coursesPurchased);
  // // console.log(coursesPurchased)

  const infoCardsData = [
    { title: "Total Students", value: totalStudents },
    { title: "Live Students", value: liveStudents },
    { title: "Total Courses", value: totalCourses },
    { title: "Live Courses", value: liveCourses },
    { title: "Certificates Generated", value: totalCertificateGenerated },
  ];

  return (
    <div className="bg-[#f8fafc] w-full px-3  adminMain overflow-x-hidden">
      <main className="bg-[#f8fafc]">
        <section className=" md:w-[97%] pt-5">
          <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 items-center justify-center">
            {infoCardsData.map((data, index) => (
              <AdminHomeInfoCards
                key={index}
                title={data.title}
                value={data.value}
                text="some text here"
              />
            ))}
          </div>
          </Suspense>
        </section>
        <section className="  gap-4 pt-10 grid-cols-1 grid lg:grid-cols-5 w-full  md:w-[97%]">
          <div className="lg:col-span-2  rounded-xl grid grid-cols-1 gap-4 lg:order-1 order-2">
            {" "}
            <Card className="bg-white  p-4 md:-h-[300px] ">
              <h2 className="text-[1.25rem] ">Revenue Generated</h2>
              <div className="flex justify-end">
        <Link href="?revenueTimeline=monthly" className={`mr-2 ${timeline === "monthly" ? "text-[#444444]" : "text-gray-500"}`}>
          Monthly
        </Link>
        <Link href="?revenueTimeline=yearly" className={`${timeline === "yearly" ? "text-[#444444]" : "text-gray-500"}`}>
          Yearly
        </Link>
      </div>
             
              
              <div className="  w-full flex justify-center items-center ">
              <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
                <BarChart
                  revenueGenerated={revenueGenerated}
                  revenueTimeline={timeline}
                  className="aspect-[2/3] "
                />
                </Suspense>
              </div>
              
            </Card>{" "}
            <Card className="bg-white p-4 md:-h-[300px]  mb-10 ">
              <h2 className="text-[1.25rem] font-[500] lg:pb-5">
                Courses Purchased
              </h2>
              <div className="flex justify-end">
        <Link href="?coursePurchased=monthly" className={`mr-2 ${coursePurchasedtimeline === "monthly" ? "text-[#444444]" : "text-gray-500"}`}>
          Monthly
        </Link>
        <Link href="?coursePurchased=yearly" className={`${coursePurchasedtimeline === "yearly" ? "text-[#444444]" : "text-gray-500"}`}>
          Yearly
        </Link>
      </div>
              <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
              <CoursesPurchased coursesPurchased={coursesPurchaseddata} coursePurchasedtimeline={coursePurchasedtimeline}/>
              </Suspense>
            </Card>
          </div>
          <div className=" bg-white rounded-xl shadow-xl lg:h-[650px] p-10 md:p-5 lg:col-span-3 mb-10  lg:order-2 order-1 ">
            <h2 className="text-[1rem] md:text-[1.25rem] font-[500] pb-7">
              Most Popular Courses
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
    <Loader/>
          </div>}>
              {mostPopularCourses.map((course, index) => (
                <AdminHomeCourseCard
                  key={course._id}
                  index={index + 1}
                  course={course}
                />
              ))}
              </Suspense>
            </div>
          </div>
        </section>
      </main>
    </div>

  );
}


const AdminHome = ({revenueTimeline,coursePurchased }) => {
  return (
    <Suspense fallback={<div className="flex flex-col items-center justify-center h-screen">
      <Loader/>
            </div>}>
      <AdminHomePage revenueTimeline={revenueTimeline} coursePurchased={coursePurchased}/>
    </Suspense>
  );
};

export default AdminHome;