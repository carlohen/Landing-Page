import { Geist, Geist_Mono } from "next/font/google";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/ui/header/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div className={`${geistSans.variable} ${geistMono.variable} 
    grid grid-rows-[20px_1fr_20px] items-center 
    justify-items-center min-h-screen p-8 pb-20 gap-16 
    sm:p-20 font-[family-name:var(--font-geist-sans)] bg-gray-900 text-white`}>

      <Header/>
      <h2 className="text-4xl text-green-400"> hello world</h2>
      <Button variant="secondary">Button</Button>
    </div>
  );
}
