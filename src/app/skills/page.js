import TopNavbar from "@/components/topNavbar";
import Footer from "@/components/Footer";
import React from "react";

export default function SkillsPage() {
  return (
      
      <div className="flex-1 flex flex-col items-center justify-center w-full px-4">
        <div className="w-full max-w-5xl flex flex-col gap-8 mt-6 mb-6">
          <h1 className="text-3xl font-bold mb-6 text-start text-gray-800 dark:text-gray-100">
            My Skills
          </h1>

          {/* Grid of skills */}
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-6">
            <i className="border p-3 rounded-2xl shadow-md devicon-html5-plain-wordmark colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-css3-plain-wordmark colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-sass-original colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-tailwindcss-original colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-javascript-plain colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-react-original colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-nextjs-original-wordmark colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-npm-original-wordmark colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-git-plain colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-materialui-plain colored text-[60px]"></i>
            <i className="border p-3 rounded-2xl shadow-md devicon-firebase-plain-wordmark colored text-[60px]"></i>
          </div>
        </div>
      </div>


  );
}
