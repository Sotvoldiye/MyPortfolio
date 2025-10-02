import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import TopNavbar from "@/components/topNavbar";
import Footer from "@/components/Footer";

const theme = createTheme({
  typography: {
    fontFamily: "monospace", // yoki "Roboto Mono, monospace"
  },
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "My Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
<link rel="stylesheet" type='text/css' href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
  <div className="flex flex-col items-center justify-center mb-4">

    <div className=" w-full max-w-2xl flex flex-col items-center justify-center mt-2">
      {/* Navbar (full width) */}
      <TopNavbar />

        {children}
      <Footer />
    </div>
    </div>
      </body>
    </html>
  );
}
