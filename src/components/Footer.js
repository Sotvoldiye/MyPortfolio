import React from "react";
import { FaPhone, FaEnvelope, FaTelegram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bottom-0 left-0 w-full relative  z-50 bg-white/30 backdrop-blur-md shadow-md">
      <div className="flex flex-col  justify-between items-start sm:flex-row md:flex-row sm:items-center p-4">
        {/* Phone */}
        <div className="flex flex-col items-start md:items-start text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium mb-1">
            <FaPhone /> <span>Phone</span>
          </div>
          <p className="font-mono">+998 97 194-97-47</p>
        </div>

        {/* Email */}
        <div className="flex flex-col items-start md:items-start text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium mb-1">
            <FaEnvelope /> <span>Email</span>
          </div>
          <p className="font-mono">sotvoldiyev209@gmail.com</p>
        </div>

        {/* Telegram */}
        <div className="flex flex-col items-start md:items-start text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-medium mb-1">
            <FaTelegram /> <span>Telegram</span>
          </div>
          <p className="font-mono">@Ulugbek_Sotvoldiyev</p>
        </div>
      </div>
    </footer>
  );
}
