import Image from "next/image";
import React from "react";

export default function Skills() {
  return (
    <div className="mb-5">
      <h2 className="text-xl font-mono mb-3">Skills</h2>
       <div className="grid grid-cols-5 sm:grid-cols-3 md:grid-cols-9 gap-6">
        <i className=" rounded-2xl devicon-html5-plain-wordmark colored text-[50px]"></i>
        <i className=" rounded-2xl devicon-css3-plain-wordmark colored text-[50px]"></i>
        <i className=" rounded-2xl devicon-sass-original colored text-[50px]"></i>
        <i className=" rounded-2xl devicon-tailwindcss-original colored text-[50px]"></i>
        <i className=" rounded-2xl devicon-javascript-plain colored text-[50px]"></i>
        <i className="rounded-2xl devicon-react-original colored text-[50px]"></i>
        <i className=" rounded-2xl devicon-nextjs-original-wordmark colored text-[50px]"></i>
        <i className="rounded-2xl devicon-npm-original-wordmark colored text-[50px]"></i>
        <i className="rounded-2xl devicon-git-plain colored text-[50px]"></i>
        <i className="rounded-2xl devicon-materialui-plain colored text-[50px]"></i>
        <i className="devicon-firebase-plain-wordmark colored text-[50px]"></i>
      </div>
    </div>
  );
}
