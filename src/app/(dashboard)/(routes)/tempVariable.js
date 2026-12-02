// tempVariable.js
import { getCurrentUser } from "@/utils/User";

let role ;

export const fetchRole = async () => {
  try {
    const userDb = await getCurrentUser();
     role = userDb.role ; // Assign role value if userDb exists and has role
    // // console.log("Role:", role);
  } catch (error) {
    console.error("Error getting user role:", error);
  }
};

export default role;