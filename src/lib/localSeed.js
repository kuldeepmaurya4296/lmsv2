import fs from "fs";
import path from "path";
import User from "../models/User.js";
import Category from "../models/Category.js";
import Course from "../models/Course.js";
import Chapter from "../models/Chapter.js";
import Attachment from "../models/Attachment.js";
import Assignment from "../models/Assignment.js";
import DiscountCoupon from "../models/DiscountCoupon.js";
import { Purchase } from "../models/Purchase.js";
import Request from "../models/Request.js";
import UserProgress from "../models/UserProgress.js";
import Submission from "../models/Submission.js";
import Rating from "../models/Rating.js";
import Certificate from "../models/Certificate.js";
import Notification from "../models/Notification.js";
import Enrollementform from "../models/Enrollementform.js";
import DemoLectureLead from "../models/DemoLectureLead.js";

const DATA_DIR = path.join(process.cwd(), "data");

function readJson(fileName) {
  const filePath = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

const COLLECTION_LOADERS = [
  { model: User, file: "users.json" },
  { model: Category, file: "categories.json" },
  { model: Course, file: "courses.json" },
  { model: Chapter, file: "chapters.json" },
  { model: Attachment, file: "attachments.json" },
  { model: Assignment, file: "assignments.json" },
  { model: DiscountCoupon, file: "discountCoupons.json" },
  { model: Purchase, file: "purchases.json" },
  { model: Request, file: "requests.json" },
  { model: UserProgress, file: "userProgress.json" },
  { model: Submission, file: "submissions.json" },
  { model: Rating, file: "ratings.json" },
  { model: Certificate, file: "certificates.json" },
  { model: Notification, file: "notifications.json" },
  { model: Enrollementform, file: "enrollmentForms.json" },
  { model: DemoLectureLead, file: "demoLectureLeads.json" },
];

export async function seedDatabaseFromDataDir({ reset = false } = {}) {
  for (const { model, file } of COLLECTION_LOADERS) {
    const docs = readJson(file);
    if (!docs.length) continue;

    if (reset) {
      await model.deleteMany({});
    } else {
      const existingCount = await model.countDocuments();
      if (existingCount > 0) continue;
    }

    await model.insertMany(docs, { ordered: false }).catch((err) => {
      if (err.code !== 11000) {
        console.warn(`Seed warning for ${file}:`, err.message);
      }
    });
  }
}
