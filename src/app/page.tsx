import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F3]">
      {/* Simple Header */}
      <header className="w-full border-b border-[#E5E4E1] bg-white">
        <div className="flex h-16 items-center px-4 lg:px-6 max-w-6xl mx-auto">
          <span className="font-serif text-lg font-medium text-[#111111]">
            AI Resume Builder
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 lg:px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="font-serif text-4xl lg:text-5xl font-medium text-[#111111] tracking-tight leading-tight">
            Build a Resume That Gets Read.
          </h1>
          <p className="mt-6 text-lg text-[#6B6B6B] max-w-lg mx-auto leading-relaxed">
            Create a professional, ATS-friendly resume in minutes. 
            Clean design. No clutter. Just results.
          </p>
          <div className="mt-10">
            <Link href="/builder">
              <Button size="lg" className="px-8">
                Start Building
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#E5E4E1] bg-white py-6">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 text-center text-sm text-[#6B6B6B]">
          KodNest Premium Build System
        </div>
      </footer>
    </div>
  );
}
