import TopNavbar from "@/components/topNavbar";
import Image from "next/image";
import React from "react";
import Footer from "@/components/Footer";

export default function About() {
  return (
      
           <div className="flex flex-1 flex-col sm:flex-row gap-8 items-center justify-between mt-6 mb-6 w-full max-w-5xl">
                {/* Left side - text */}
          <section className="max-w-xl font-mono">
            <h1 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">
              About Me
            </h1>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              I am <span className="font-semibold">Ulug‘bek Sotvodliyev</span>,
              a Frontend Developer passionate about building modern and
              user-friendly web applications. I specialize in creating
              efficient, responsive, and visually appealing interfaces.
            </p>
            <img
              src="/image/avatars.jpg"
              alt="My Avatar"
              className=" shadow-lg w-full mb-6 opacity-[0.5]"
            />
            {/* Skills */}
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-500">
                Skills
              </h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                <li>
                  <span className="font-medium">Frontend:</span> HTML, CSS,
                  JavaScript, React, Next.js
                </li>
                <li>
                  <span className="font-medium">Tools & Libraries:</span> Git,
                  GitHub, Redux Toolkit, RTK Query, styled-components, Tailwind
                  CSS
                </li>
                <li>
                  <span className="font-medium">Additional:</span> UI/UX
                  principles, API integration, modular architecture
                </li>
              </ul>
            </div>

            {/* Goals */}
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-500">
                Goals
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Continue improving my frontend development skills by working on
                real-world projects. Pursue <b>Foundation + Cybersecurity</b>{" "}
                studies in 2026, with the aim of becoming a specialist in this
                field. Contribute to international projects combining frontend
                and cybersecurity knowledge.
              </p>
            </div>

            {/* Personal Qualities */}
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-2 text-gray-600">
                Personal Qualities
              </h2>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                <li>Strong problem-solving and analytical thinking</li>
                <li>Fast learner, always eager to explore new technologies</li>
                <li>Work effectively both independently and in a team</li>
              </ul>
            </div>
          </section>
        </div>

  );
}
