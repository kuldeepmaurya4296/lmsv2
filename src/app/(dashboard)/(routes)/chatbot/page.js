import React from "react";
import { AvatarImage, AvatarFallback, Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function chatbot() {
  return (
    <main className="flex-1 bg-gray-100 dark:bg-gray-800 p-6">
      <div className="max-w-3xl mx-auto h-full flex flex-col justify-center items-center">
        <div className="flex-1 overflow-y-auto space-y-4 py-4">
          <div className="flex items-start space-x-4">
            <Avatar>
              <AvatarImage alt="AI Avatar" src="/placeholder-user.jpg" />
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-4 max-w-[70%]">
              <p className="text-gray-800 dark:text-gray-200">
                Hello! I&apos;m an AI assistant. How can I help you today?
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4 justify-end">
            <div className="bg-blue-500 text-white rounded-lg p-4 max-w-[70%]">
              <p>I have a question about the latest product updates.</p>
            </div>
            <Avatar>
              <AvatarImage alt="User Avatar" src="/placeholder-user.jpg" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex items-start space-x-4">
            <Avatar>
              <AvatarImage alt="AI Avatar" src="/placeholder-user.jpg" />
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-4 max-w-[70%]">
              <p className="text-gray-800 dark:text-gray-200">
                Sure, I&apos;d be happy to help with that. What would you like to
                know about the latest product updates?
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4 justify-end">
            <div className="bg-blue-500 text-white rounded-lg p-4 max-w-[70%]">
              <p>
                I&apos;m curious about the new features and improvements that have
                been made.
              </p>
            </div>
            <Avatar>
              <AvatarImage alt="User Avatar" src="/placeholder-user.jpg" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex items-start space-x-4">
            <Avatar>
              <AvatarImage alt="AI Avatar" src="/placeholder-user.jpg" />
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-4 max-w-[70%]">
              <p className="text-gray-800 dark:text-gray-200">
                The latest product updates include several new features and
                improvements:
              </p>
              <ul className="list-disc pl-6 mt-2">
                <li>Improved user interface with a more intuitive design</li>
                <li>
                  Enhanced search functionality for faster access to information
                </li>
                <li>
                  Integration with popular productivity tools for seamless
                  workflows
                </li>
                <li>Expanded data visualization options for better insights</li>
                <li>Streamlined onboarding process for new users</li>
              </ul>
            </div>
          </div>
          <div className="flex items-start space-x-4 justify-end">
            <div className="bg-blue-500 text-white rounded-lg p-4 max-w-[70%]">
              <p>
                That sounds great! I&apos;m particularly interested in the data
                visualization improvements. Can you tell me more about that?
              </p>
            </div>
            <Avatar>
              <AvatarImage alt="User Avatar" src="/placeholder-user.jpg" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex items-start space-x-4">
            <Avatar>
              <AvatarImage alt="AI Avatar" src="/placeholder-user.jpg" />
              <AvatarFallback>AI</AvatarFallback>
            </Avatar>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-4 max-w-[70%]">
              <p className="text-gray-800 dark:text-gray-200">
                Absolutely, the new data visualization features include:
              </p>
              <ul className="list-disc pl-6 mt-2">
                <li>
                  Interactive charts and graphs for better data exploration
                </li>
                <li>
                  Customizable dashboards to display key metrics at a glance
                </li>
                <li>Ability to create and share custom report templates</li>
                <li>
                  Enhanced filtering and sorting options for data analysis
                </li>
                <li>
                  Seamless integration with popular business intelligence tools
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="bg-gray-100  fixed bottom-0 left-0 right-0  md:ml-52  dark:bg-gray-900 p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <Input
              className="flex-1 bg-white dark:bg-gray-800 rounded-lg px-4 py-2 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Type your message..."
              type="text"
            />
            <Button variant="primary">Send</Button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default chatbot;

function HelpCircleIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function SettingsIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
