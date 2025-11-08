import React from "react";
import { FlipWords } from "@/components/ui/flip-words";
import { ModeToggle } from "@/components/mode-toggle";

export function FlipWordsDemo() {
  const words = ["better", "cute", "beautiful", "modern"];

  return (
    <div className="h-[40rem] flex justify-center items-center px-4">
      <div className="text-4xl mx-auto font-normal text-neutral-600 dark:text-neutral-400">
        Build
        <FlipWords words={words} /> <br />
        websites with Aceternity UI
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      <nav className="absolute w-full p-4">
        <div className="flex justify-end">
          <ModeToggle />
        </div>
      </nav>
      <section className="flex justify-center items-center h-screen">
        <div className="text-4xl mx-auto font-normal text-neutral-600 dark:text-neutral-400">
          Build
          <FlipWords words={["better", "cute", "beautiful", "modern"]} /> <br />
          websites with Aceternity UI
        </div>
      </section>
    </div>
  );
}
