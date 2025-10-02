// components/TopNavbar.jsx
import React from "react";
import { AiOutlineHome } from "react-icons/ai";
import { IoPersonOutline } from "react-icons/io5";
import { GiSkills } from "react-icons/gi";
import { GoProjectRoadmap } from "react-icons/go";
import Link from "next/link";

export default function TopNavbar() {
  return (
    <div className="top-0 left-0 w-full sticky z-50 bg-white/30 backdrop-blur-md shadow-md">
      <div className=" flex justify-between items-center p-4">
        <div className="flex gap-5 text-2xl cursor-pointer">
          <Link href="/"><AiOutlineHome /></Link>
         <Link href="/about"> <IoPersonOutline /></Link>
         <Link href="/skills"><GiSkills /></Link>
          <Link href="/project"> <GoProjectRoadmap /></Link>         
        </div>
      </div>
    </div>
  );
}
