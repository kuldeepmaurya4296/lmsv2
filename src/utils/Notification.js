"use server";
import dbConnect from "@/lib/dbConnect";
import Notification from "../models/Notification";

export async function createnotification(userId, type, message) {
  try {
    await dbConnect();
    const notification = new Notification({
      userId,
      type,
      message,
    });
    await notification.save();
  } catch (error) {
    console.error("Error creating notification:", error.message);
  }
}

export async function getNotifications(userId) {
  try {
    await dbConnect();
    if (!userId) return [];

    const notifications = await Notification.find({
      userId,
      read: false,
    })
      .sort({ timestamp: -1 })
      .lean();

    return JSON.parse(JSON.stringify(notifications));
  } catch (error) {
    console.error("Error retrieving notifications:", error.message);
    return [];
  }
}

export async function markNotificationAsRead(notificationId) {
  try {
    await dbConnect();
    const notification = await Notification.findById(notificationId);
    if (notification) {
      notification.read = true;
      await notification.save();
    }
  } catch (error) {
    console.error("Error marking notification as read:", error.message);
  }
}
