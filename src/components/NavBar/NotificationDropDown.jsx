import React, { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

import {
  PopoverTrigger,
  PopoverContent,
  Popover,
} from "@/components/ui/popover";
import {
  CardTitle,
  CardDescription,
  CardHeader,
  CardContent,
  Card,
} from "@/components/ui/card";
import { BellIcon } from "@radix-ui/react-icons";
import { getNotifications, markNotificationAsRead } from "@/utils/Notification";
import { getCurrentUser } from "@/utils/User";

function NotificationDropDown() {
  const [userId, setUserId] = useState("");
  const [role, setRole] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  useEffect(() => {
    async function fetchUser() {
      try {
        const userDb = await getCurrentUser();
        if (!userDb) {
          setNotifications([]);
          return;
        }
        const userId = userDb._id;
        const userRole = userDb.role;
        setUserId(userId);
        setRole(userRole);

        // Fetch notifications based on userId
        const fetchedNotifications = await getNotifications(userId);
        setNotifications(Array.isArray(fetchedNotifications) ? fetchedNotifications : []);
      } catch (error) {
        console.error('Error fetching user or notifications:', error.message);
        setNotifications([]);
      } finally {
        setIsLoading(false);
      }
    }
    fetchUser();
  }, []);

  const handlePopoverClose = async () => {
    if (isPopoverOpen) {
      try {
        await Promise.all(notifications.map(notification => 
          markNotificationAsRead(notification._id)
        ));
      } catch (error) {
        console.error('Error marking notifications as read:', error.message);
      }
      setIsPopoverOpen(false);
    }
  };

  const ROLE_NOTIFICATION_TYPES = {
    admin: new Set(["welcome", "role_update", "course_purchase", "payment", "new_course", "request"]),
    teacher: new Set(["welcome", "role_update", "new_course", "request"]),
    student: new Set(["welcome", "role_update", "course_purchase", "course_complete", "payment", "new_course"]),
  };

  const roleBasedNotifications = Array.isArray(notifications)
    ? notifications.filter((notification) => {
        const allowed = ROLE_NOTIFICATION_TYPES[role];
        return allowed ? allowed.has(notification.type) : true;
      })
    : [];

  return (
    <Popover onOpenChange={(open) => setIsPopoverOpen(open)}>
      <PopoverTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          aria-label={`Notifications (${roleBasedNotifications.length} unread)`}
        >
          <BellIcon className="h-6 w-6" aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0 w-[320px] mx-6" onClose={handlePopoverClose}>
        <Card className="shadow-none border-0">
          <CardHeader className="border-b">
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              You have {roleBasedNotifications.length} unread messages.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {isLoading ? (
              <p>Loading notifications...</p>
            ) : roleBasedNotifications.length > 0 ? (
              roleBasedNotifications.map((notification) => (
                <div key={notification._id} className="mb-4 grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0">
                  <span className="flex h-2 w-2 translate-y-1.5 rounded-full bg-blue-500" />
                  <div className="grid gap-1">
                    <p className="text-sm font-medium">{notification.message}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(notification.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p>No notifications available.</p>
            )}
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}

export default NotificationDropDown;
