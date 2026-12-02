'use server'
import dbConnect from "@/lib/dbConnect";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { cache } from "react";
import Notification from "../models/Notification";

export async function createnotification(userId,type,message){
    try {
        await dbConnect()
        const notifications= new Notification({
            userId,
            type,
            message
        })

        await notifications.save();
        // console.log("notification Created Succesfully")
    } catch (error) {
        // console.log("Error created in message....")
    }
}


export async function getNotifications(userId) {
    try {
        // Ensure database connection
        await dbConnect();

        // Find unread notifications for the given userId
        const notifications = await Notification.find({ 
            userId, 
            read: false 
        }).sort({ timestamp: -1 });

        if (notifications.length === 0) {
            return { message: 'No unread notifications found.' };
        }

        // Return notifications if they exist
        return notifications;
    } catch (error) {
        console.error('Error retrieving notifications:', error.message);
        throw new Error('Unable to retrieve notifications.');
    }
}



export async function markNotificationAsRead(notificationId) {
    try {
        await dbConnect()
      const notifications = await Notification.findById(notificationId);
      if (notifications) {s
        notifications.read = true;
        await notifications.save();
        // console.log('Notification marked as read:', notifications);
      } else {
        // console.log('Notification not found');
      }
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
} 