"use client";
import React from "react";
import Project from "@/components/Project";
import TopNavbar from "@/components/topNavbar";
import Footer from "@/components/Footer";

export default function ProjectsPage() {
  return (

           <div className="flex flex-1 flex-col sm:flex-row gap-8 justify-between mt-6 mb-6 w-ful">
                 <div className="">
              <Project/>
             </div>
             </div>

  )
}
