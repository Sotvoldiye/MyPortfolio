import Footer from "@/components/Footer";
import Project from "@/components/Project";
import Skills from "@/components/Skills";
import TopNavbar from "@/components/topNavbar";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Page() {
  return (
      <div className="w-full max-w-2xl flex flex-col items-center justify-center mt-2">
        {/* Navbar */}

        {/* Hero Section */}
        <div className="flex flex-1 flex-col sm:flex-row gap-8 items-center justify-between mt-6 mb-6 w-full max-w-5xl">
          {/* Left Content */}
          <section className="flex-1 max-w-md  sm:text-left px-2">
            <h3 className="text-2xl sm:text-3xl font-semibold">
              Frontend Developer
            </h3>
            <div className="mt-4 ">
              <h2 className="text-xl sm:text-2xl font-bold">
                Hi 👋 I&apos;m Sotvoldiyev Ulugbek
              </h2>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                I&apos;m a Junior Frontend Developer striving to create modern,
                responsive, and user-friendly websites. I am proficient in
                React, Next.js, and JavaScript, and I have a passion for
                learning and improving every day.
              </p>
            </div>

            {/* About Button */}
            <div className="mt-6">
              <Link
                href={"/about"}
                className="relative px-6 py-3 w-48 text-white cursor-pointer 
                overflow-hidden transition-all duration-300 bg-[#718bb6] flex items-center justify-center group"
              >
                <span className="relative z-10 text-center transition-all duration-300 group-hover:tracking-[2px]">
                  About Me
                </span>

                {/* ::before */}
                <span
                  className="absolute inset-0 border border-white/50 opacity-0 
                  scale-x-[0.1] group-hover:opacity-100 group-hover:scale-x-100 
                  transition-all duration-300"
                ></span>

                {/* ::after */}
                <span
                  className="absolute inset-0 bg-white/10 transition-all duration-300 
                  group-hover:opacity-0 group-hover:scale-x-[0.1]"
                ></span>
              </Link>
            </div>
          </section>

          {/* Avatar */}
          <div className="flex-shrink-0">
            <Image
              src="/image/avatar.jpg"
              alt="My Avatar"
              width={220}
              height={220}
              className="rounded-full shadow-lg object-cover"
            />
          </div>
        </div>

        {/* Skills & Projects */}
      
          <Skills />
          <Project />

        {/* Footer */}
        <Footer />
      </div>
  );
}
