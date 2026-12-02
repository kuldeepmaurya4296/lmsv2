import DashboardNav from "@/components/NavBar/DashboardNav";
import dbConnect from "@/lib/dbConnect";
import { createCategory } from "@/utils/Category";
import { createTeacherUser, createUser, getCurrentUser } from "@/utils/User";
import { auth, clerkClient, currentUser, getAuth } from "@clerk/nextjs/server";
import EnrollmentForm from "@/components/enrollmentForm/EnrollmentForm";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }) {
  //   const {userId} = await auth();

  const userDb = await getCurrentUser();
  // // console.log("UserDb in layout :", userDb);
  // // console.log(
  //   "test",
  //   userDb?.role == "student" && !userDb?.isEnrolledForm,
  //   userDb.role,
  //   userDb?.isEnrolledForm
  // );

  // // console.log(userDb);
  // await dbConnect();
  // if(userDb){
  // if (userDb?.role == "student" && !userDb?.isEnrolledForm) {
  //   return <EnrollmentForm />;
  // }
  return (
    <div className="min-h-screen h-full flex items-center justify-center">
      <DashboardNav>{children}</DashboardNav>
    </div>
  );
}

// }
