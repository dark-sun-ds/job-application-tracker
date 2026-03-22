"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const ImageTabs = () => {
  const [activeTabs, setActiveTabs] = useState("organize");

  return (
    <section className="border-t bg-white py-16 border-gray-200">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="flex gap-2 justify-center mb-8">
            <Button
              onClick={() => setActiveTabs("organize")}
              className={`rounded-lg text-xl px-6 py-3 font-medium transition-colors ${activeTabs === "organize" ? "bg-primary text-white hover:bg-primary/90" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
            >
              Organize Applications
            </Button>
            <Button
              onClick={() => setActiveTabs("hired")}
              className={`rounded-lg text-xl px-6 py-3 font-medium transition-colors ${activeTabs === "hired" ? "bg-primary text-white hover:bg-primary/90" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
            >
              Get Hired
            </Button>
            <Button
              onClick={() => setActiveTabs("boards")}
              className={`rounded-lg text-xl px-6 py-3 font-medium transition-colors ${activeTabs === "boards" ? "bg-primary text-white hover:bg-primary/90" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
            >
              Manage Boards
            </Button>
          </div>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border-gray-200 shadow-xl">
            {activeTabs === "organize" && (
              <Image
                src="/hero-images/hero1.png"
                alt="Organize Applications"
                width={1200}
                height={800}
              />
            )}
            {activeTabs === "hired" && (
              <Image
                src="/hero-images/hero2.png"
                alt="Get Hired"
                width={1200}
                height={800}
              />
            )}
            {activeTabs === "boards" && (
              <Image
                src="/hero-images/hero3.png"
                alt="Manage Boards"
                width={1200}
                height={800}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageTabs;
