import { Fira_Code } from "next/font/google";
import "./globals.css";

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

export const metadata = {
  title: "Saju Mia - React & Shopify Developer",
  description: "Results-driven React & Shopify Developer with hands-on experience building high-converting Shopify stores.",
};

import SocialSidebar from "../components/SocialSidebar";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${firaCode.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#282C33]">
        <SocialSidebar />
        {children}
      </body>
    </html>
  );
}
