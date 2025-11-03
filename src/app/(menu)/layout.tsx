import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "../globals.css";
import Summary from "@/components/organism/Summary";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "💰 Budget Tracker",
  description: "Kelola keuangan Anda dengan mudah dan efektif",
};

export default function MenuLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main
      className={`${poppins.className} h-screen bg-gradient-to-r from-indigo-500 to-teal-400 p-4`}
    >
      <div className="rounded-lg">
        <Summary />
        <main className="bg-background rounded-b-lg p-6">{children}</main>
      </div>
    </main>
    // <html lang="en">
    //   <body
    //     className={`${poppins.className} bg-gradient-to-r from-indigo-500 to-teal-400 p-4`}
    //   >
    //     <div className="rounded-lg">
    //       <Summary />
    //       <main className="bg-background rounded-b-lg p-6">{children}</main>
    //     </div>
    //   </body>
    // </html>
  );
}
