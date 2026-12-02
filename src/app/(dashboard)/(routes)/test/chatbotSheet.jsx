"use client"
import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaComments, FaQuestionCircle, FaExclamationTriangle, FaInfoCircle, FaPaperPlane } from "react-icons/fa";

function ChatbotSheet() {
  const [messages, setMessages] = useState([
    { text: "Hello! How can I assist you today?", sender: "bot" },
    { text: "What are the latest alerts?", sender: "user" },
    { text: "Here are the latest alerts: No new alerts at this time.", sender: "bot" },
  ]);

  const [userInput, setUserInput] = useState("");

  const handleUserInput = (query) => {
    if (!query.trim()) return;
    const userMessage = { text: query, sender: "user" };
    const botResponse = getBotResponse(query);
    setMessages((prevMessages) => [...prevMessages, userMessage, botResponse]);
    setUserInput("");
  };

  const getBotResponse = (query) => {
    let responseText = "";
    switch (query) {
      case "Latest Alerts":
        responseText = "Here are the latest alerts: No new alerts at this time.";
        break;
      case "Report Issue":
        responseText = "Please describe the issue you are facing.";
        break;
      case "Help":
        responseText = "How can I help you? Please ask your question.";
        break;
      default:
        responseText = "I'm sorry, I didn't understand that.";
    }
    return { text: responseText, sender: "bot" };
  };

  return (
    <Sheet>
      <SheetTrigger className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300">
        <FaComments className="mr-2" />
        Open Chatbot
      </SheetTrigger>
      <SheetContent className="p-4 max-w-md mx-auto bg-white rounded-lg shadow-lg ">
        <SheetHeader>
          <SheetTitle className="text-lg font-bold">Chatbot</SheetTitle>
          <SheetDescription className="text-sm text-gray-500">
            Ask me anything!
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col space-y-2 mt-4 overflow-y-auto ">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`p-2 rounded-lg ${
                msg.sender === "user" ? "bg-blue-500 text-white self-end" : "bg-gray-200 text-black"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>
        <div className="mt-4 flex space-x-2">
          <button
            onClick={() => handleUserInput("Latest Alerts")}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
          >
            <FaInfoCircle className="mr-2" /> Latest Alerts
          </button>
          <button
            onClick={() => handleUserInput("Report Issue")}
            className="flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition duration-300"
          >
            <FaExclamationTriangle className="mr-2" /> Report Issue
          </button>
          <button
            onClick={() => handleUserInput("Help")}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-300"
          >
            <FaQuestionCircle className="mr-2" /> Help
          </button>
        </div>
        <div className="mt-4 flex">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-500"
            placeholder="Type your message..."
          />
          <button
            onClick={() => handleUserInput(userInput)}
            className="ml-2 flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
          >
            <FaPaperPlane />
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default ChatbotSheet;
