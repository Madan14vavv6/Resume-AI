"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Builder", href: "/builder" },
  { label: "Preview", href: "/preview" },
  { label: "Proof", href: "/proof" },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E4E1] bg-white">
      <div className="flex h-16 items-center justify-between px-4 lg:px-6 max-w-6xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <span className="font-serif text-lg font-medium text-[#111111]">
            AI Resume Builder
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm font-medium transition-colors duration-[180ms] rounded-[6px] ${
                  isActive
                    ? "text-[#8B0000] bg-[#F7F6F3]"
                    : "text-[#6B6B6B] hover:text-[#111111]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
