"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import NotificationDropDown from "@/components/NavBar/NotificationDropDown";
import NavLink from "./NavLink";
import {
  BookIcon,
  BotIcon,
  CalendarIcon,
  HomeIcon,
  BadgeIcon,
  LeafIcon,
  MenuIcon,
  PieChartIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
  VideoIcon,
} from "@/app/icons";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CiDiscount1 } from "react-icons/ci";

import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import { useParams, usePathname, useRouter } from "next/navigation";
import { getCurrentUser } from "@/utils/User";
import { MdOutlineFindInPage } from "react-icons/md";
import FetaLogo from "@/components/FetaLogo";

export default function DashboardNav({ children }) {
  const [role, setRole] = useState();
  const [isLocalDemo, setIsLocalDemo] = useState(false);
  const router = useRouter();

  const params = useParams();
  useEffect(() => {
    async function fetchRole() {
      const userDb = await getCurrentUser();
      if (!userDb) return;
      setRole(userDb.role);
      setIsLocalDemo(Boolean(userDb.userId?.startsWith("dummy_")));
    }
    fetchRole();
  }, []);

  const handleDemoLogout = async () => {
    await fetch("/api/local-auth", { method: "DELETE" });
    router.push("/sign-in");
    router.refresh();
  };

  const pathName = usePathname();
  // // console.log(pathName);
  const [isSideBarOpen, setisSideBarOpen] = useState(false);
  // // console.log(role);
  return (
    <TooltipProvider>
      <div className=" w-full">
        <div className="flex h-screen  relative   ">
          <aside
            className={`${
              isSideBarOpen
                ? "md:w-48"
                : " md:w-20 -translate-x-96 md:translate-x-0 "
            } fixed h-full top-0 left-0 bg-white border-r border-[#e2e8f0] text-[#0f172a] transition-all ease-in-out duration-500 z-20`}
          >
            <div className="flex h-16 items-center bg-white   px-6">
              <Button
                onClick={() => setisSideBarOpen(!isSideBarOpen)}
                className="hover:bg-transparent"
                size="icon"
                variant="ghost"
                aria-label={isSideBarOpen ? "Close sidebar" : "Open sidebar"}
                aria-expanded={isSideBarOpen}
              >
                {isSideBarOpen ? (
                  <AiOutlineClose className="h-6 w-6 text-[#3E3E3E]" />
                ) : (
                  <MenuIcon className="h-6 w-6 text-[#3E3E3E]" />
                )}
              </Button>{" "}
              {/* {isSideBarOpen && (
                  <span className="ml-4 uppercase">{role}</span>
                )} */}
            </div>{" "}
            
              <>
                {role == "admin" && (
                  <nav className="flex flex-col space-y-1 px-2 py-6">
                    <NavLink
                      href="/"
                      icon={<HomeIcon className="h-6 w-6" />}
                      text="Home"
                      isActive={pathName === "/"}
                      isSideBarOpen={isSideBarOpen}
                    />

                    <NavLink
                      href="/courses"
                      icon={<BookIcon className="h-6 w-6" />}
                      text="Courses"
                      isActive={
                        pathName === "/courses" ||
                        pathName.startsWith(`/courses/${params.courseId}`)
                      }
                      isSideBarOpen={isSideBarOpen}
                    />

                    {/* <NavLink
                      href="/calendar"
                      icon={<CalendarIcon className="h-6 w-6" />}
                      text="Calendar"
                      isActive={pathName === "/calendar"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}

                    {/* <NavLink
                      href="/chatbot"
                      icon={<BotIcon className="h-6 w-6" />}
                      text="AI Assistant"
                      isActive={pathName === "/chatbot"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}

                    <NavLink
                      href="/users?query=all"
                      icon={<UsersIcon className="h-6 w-6" />}
                      text="Users"
                      isActive={pathName === "/users"}
                      isSideBarOpen={isSideBarOpen}
                    />

                    {/* <NavLink
                      href="/livelectures"
                      icon={<VideoIcon className="h-6 w-6" />}
                      text="Live Lectures"
                      isActive={pathName === "/livelectures"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}

                    <NavLink
                      href="/enrollment-form"
                      icon={<PieChartIcon className="h-6 w-6" />}
                      text="Enrollment Form"
                      isActive={pathName === "/enrollment-form"}
                      isSideBarOpen={isSideBarOpen}
                    />

                    <NavLink
                      href="/certificates"
                      icon={<BadgeIcon className="h-6 w-6" />}
                      text="Certificates"
                      isActive={pathName === "/certificates"}
                      isSideBarOpen={isSideBarOpen}
                    />
                    <NavLink
                      href="/discount-vouchers"
                      icon={<CiDiscount1 className="" />}
                      text="Coupon Management"
                      isActive={pathName === "/discount-vouchers"}
                      isSideBarOpen={isSideBarOpen}
                    />
                    <NavLink
                      href="/leads"
                      icon={<LeafIcon className="h-6 w-6" />}
                      text="Leads"
                      isActive={pathName === "/leads"}
                      isSideBarOpen={isSideBarOpen}
                    />

                    <NavLink
                      href="/settings"
                      icon={<SettingsIcon className="h-6 w-6" />}
                      text="Settings"
                      isActive={pathName === "/settings"}
                      isSideBarOpen={isSideBarOpen}
                    />
                  </nav>
                )}
                {role == "teacher" && (
                  <nav className="flex flex-col space-y-2 px-2 py-6">
                    <NavLink
                      href="/"
                      icon={<HomeIcon className="h-6 w-6" />}
                      text="Home"
                      isActive={pathName === "/"}
                      isSideBarOpen={isSideBarOpen}
                    />

                    <NavLink
                      href="/courses"
                      icon={<BookIcon className="h-6 w-6" />}
                      text="Courses"
                      isActive={
                        pathName === "/courses" ||
                        pathName.startsWith(`/courses/${params.courseId}`)
                      }
                      isSideBarOpen={isSideBarOpen}
                    />

                    {/* <NavLink
                      href="/calendar"
                      icon={<CalendarIcon className="h-6 w-6" />}
                      text="Calendar"
                      isActive={pathName === "/calendar"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}

                    {/* <NavLink
                      href="/livelectures"
                      icon={<VideoIcon className="h-6 w-6" />}
                      text="Live Lectures"
                      isActive={pathName === "/livelectures"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}

                    {/* <NavLink
                      href="/chatbot"
                      icon={<BotIcon className="h-6 w-6" />}
                      text="AI Assistant"
                      isActive={pathName === "/chatbot"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}

                    <NavLink
                      href="/settings"
                      icon={<SettingsIcon className="h-6 w-6" />}
                      text="Settings"
                      isActive={pathName === "/settings"}
                      isSideBarOpen={isSideBarOpen}
                    />
                  </nav>
                )}
                {role == "student" && (
                  <nav className="flex flex-col space-y-2 px-4 py-6">
                    <NavLink
                      href="/"
                      icon={<HomeIcon className="h-6 w-6 " />}
                      text="Home"
                      isActive={pathName === "/"}
                      isSideBarOpen={isSideBarOpen}
                    />

                    <NavLink
                      href="/courses"
                      icon={<BookIcon className="h-6 w-6 text-[#595959]" />}
                      text="Courses"
                      isActive={
                        pathName === "/courses" ||
                        pathName.startsWith(`/courses/${params.courseId}`)
                      }
                      isSideBarOpen={isSideBarOpen}
                    />

                    {/* <NavLink
                      href="/calendar"
                      icon={<CalendarIcon className="h-6 w-6" />}
                      text="Calendar"
                      isActive={pathName === "/calendar"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}

                    {/* <NavLink
                      href="/livelectures"
                      icon={<VideoIcon className="h-6 w-6" />}
                      text="Live Lectures"
                      isActive={pathName === "/livelectures"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}

                    <NavLink
                      href="/certificates"
                      icon={<BadgeIcon className="h-6 w-6 text-[#595959]" />}
                      text="Certificates"
                      isActive={pathName === "/certificates"}
                      isSideBarOpen={isSideBarOpen}
                    />

                    {/* <NavLink
                      href="/chatbot"
                      icon={<BotIcon className="h-6 w-6" />}
                      text="AI Assistant"
                      isActive={pathName === "/chatbot"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}
                    {/* 
                    <NavLink
                      href="#"
                      icon={<MdOutlineFindInPage className="h-6 w-6" />}
                      text="Find Jobs"
                      isActive={pathName === "#"}
                      isSideBarOpen={isSideBarOpen}
                    /> */}

                    <NavLink
                      href="/settings"
                      icon={<SettingsIcon className="h-6 w-6 text-[#595959]" />}
                      text="Settings"
                      isActive={pathName === "/settings"}
                      isSideBarOpen={isSideBarOpen}
                    />
                  </nav>
                )}
              </>
          </aside>
          <div className={`flex-1 w-full ${isSideBarOpen ? "md:ml-48" : "md:ml-20 "}`}>
            <header className="flex h-16 w-full items-center justify-between border-b border-[#e2e8f0] bg-white px-6 dark:border-gray-800 dark:bg-gray-950 sticky top-0 z-50">
              <div className="flex items-center space-x-4  ">
                <Button
                  onClick={() => setisSideBarOpen(!isSideBarOpen)}
                  className="md:hidden"
                  size="icon"
                  variant="ghost"
                  aria-label={isSideBarOpen ? "Close navigation menu" : "Open navigation menu"}
                  aria-expanded={isSideBarOpen}
                >
                  {isSideBarOpen ? (
                    <AiOutlineClose className="h-6 w-6" />
                  ) : (
                    <MenuIcon className="h-6 w-6" />
                  )}
                </Button>
                <Link href={"/"} className="flex items-center space-x-2" aria-label="FETA LMS Home">
                  <FetaLogo />
                </Link>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative hidden md:block">
                  <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400 z-10" aria-hidden="true" />
                  <Input
                    className="pl-8 w-[200px] md:w-[300px] bg-white"
                    placeholder="Search..."
                    aria-label="Search courses and content"
                    type="search"
                  />
                </div>
                <NotificationDropDown role={role} />
                {isLocalDemo && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleDemoLogout}
                    aria-label="Switch panel or sign out of demo"
                  >
                    Switch Panel ({role})
                  </Button>
                )}
                <UserButton fallbackRedirectUrl="/sign-up" />
              </div>
            </header>
            {children}
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
// function SkeletonLoader() {
//   // Customize the skeleton loader based on your design
//   return (
//     <div className="flex flex-col space-y-2 px-2 py-6">
//       <div className="animate-pulse bg-gray-800 h-8 w-10 rounded-md"></div>
//       <div className="animate-pulse bg-gray-800 h-8 w-10 rounded-md"></div>
//       <div className="animate-pulse bg-gray-800 h-8 w-10 rounded-md"></div>{" "}
//       <div className="animate-pulse bg-gray-800 h-8 w-10 rounded-md"></div>
//       <div className="animate-pulse bg-gray-800 h-8 w-10 rounded-md"></div>
//       <div className="animate-pulse bg-gray-800 h-8 w-10 rounded-md"></div>{" "}
//       <div className="animate-pulse bg-gray-800 h-8 w-10 rounded-md"></div>
//       <div className="animate-pulse bg-gray-800 h-8 w-10 rounded-md"></div>
//       <div className="animate-pulse bg-gray-800 h-8 w-10 rounded-md"></div>
//     </div>
//   );
// }
