export const LOCAL_DEMO_ACCOUNTS = [
  {
    role: "admin",
    label: "Admin Panel",
    email: "admin@feta.local",
    otp: "123456",
    userId: "dummy_admin_1",
    firstName: "Vikramaditya",
    lastName: "Rao",
    imageUrl: "/adminHome.png",
  },
  {
    role: "teacher",
    label: "Teacher Panel",
    email: "teacher@feta.local",
    otp: "123456",
    userId: "dummy_teacher_1",
    firstName: "Dr. Meera",
    lastName: "Nair",
    imageUrl: "/professionals.png",
  },
  {
    role: "student",
    label: "Student Panel",
    email: "student@feta.local",
    otp: "123456",
    userId: "dummy_student_1",
    firstName: "Aarav",
    lastName: "Sharma",
    imageUrl: "/StudentProfile.png",
  },
];

const EXTRA_DUMMY_PROFILES = {
  dummy_teacher_2: {
    firstName: "Prof. Arjun",
    lastName: "Deshmukh",
    email: "arjun.deshmukh@feta.local",
    phone: "+91-9810011223",
    imageUrl: "/professionals.png",
  },
  dummy_teacher_3: {
    firstName: "Dr. Kavita",
    lastName: "Krishnan",
    email: "kavita.krishnan@feta.local",
    phone: "+91-9810022334",
    imageUrl: "/professionals.png",
  },
  dummy_student_2: {
    firstName: "Priya",
    lastName: "Patel",
    email: "priya.patel@example.com",
    phone: "+91-9123456780",
    imageUrl: "/StudentProfile.png",
  },
  dummy_student_3: {
    firstName: "Rohan",
    lastName: "Verma",
    email: "rohan.verma@example.com",
    phone: "+91-9811122233",
    imageUrl: "/StudentProfile.png",
  },
  dummy_student_4: {
    firstName: "Ananya",
    lastName: "Iyer",
    email: "ananya.iyer@example.com",
    phone: "+91-9822233344",
    imageUrl: "/StudentProfile.png",
  },
  dummy_student_5: {
    firstName: "Siddharth",
    lastName: "Kulkarni",
    email: "siddharth.k@example.com",
    phone: "+91-9833344455",
    imageUrl: "/StudentProfile.png",
  },
  dummy_student_6: {
    firstName: "Neha",
    lastName: "Gupta",
    email: "neha.gupta@example.com",
    phone: "+91-9844455566",
    imageUrl: "/StudentProfile.png",
  },
  dummy_student_7: {
    firstName: "Karthik",
    lastName: "Subramanian",
    email: "karthik.s@example.com",
    phone: "+91-9855566677",
    imageUrl: "/StudentProfile.png",
  },
  dummy_student_8: {
    firstName: "Fatima",
    lastName: "Khan",
    email: "fatima.khan@example.com",
    phone: "+91-9866677788",
    imageUrl: "/StudentProfile.png",
  },
};

export const LOCAL_DEMO_COOKIE = "feta_local_user";

export function isLocalDemoAuthEnabled() {
  return (
    process.env.USE_LOCAL_DB === "true" ||
    process.env.NODE_ENV !== "production"
  );
}

export function getDummyClerkProfile(userId) {
  const match = LOCAL_DEMO_ACCOUNTS.find((acc) => acc.userId === userId);
  if (match) {
    return {
      id: match.userId,
      firstName: match.firstName,
      lastName: match.lastName,
      emailAddresses: [{ emailAddress: match.email }],
      phoneNumbers: [{ phoneNumber: "+91-9876543210" }],
      imageUrl: match.imageUrl,
    };
  }
  const extra = EXTRA_DUMMY_PROFILES[userId];
  if (extra) {
    return {
      id: userId,
      firstName: extra.firstName,
      lastName: extra.lastName,
      emailAddresses: [{ emailAddress: extra.email }],
      phoneNumbers: [{ phoneNumber: extra.phone }],
      imageUrl: extra.imageUrl,
    };
  }
  return {
    id: userId,
    firstName: "Demo",
    lastName: "User",
    emailAddresses: [{ emailAddress: `${userId}@feta.local` }],
    phoneNumbers: [{ phoneNumber: "+91-9000000000" }],
    imageUrl: "/placeholder.svg",
  };
}
