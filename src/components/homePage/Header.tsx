"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const navigation = [
  { name: "TOP", href: "/#top" },
  { name: "SERVICE", href: "/#service" },
  { name: "WORK", href: "/#work" },
  { name: "COMPANY", href: "/#company" },
  { name: "MEMBER", href: "/members" },
  { name: "RECRUIT", href: "/recruit" },
  { name: "CONTACT", href: "/contact" },
];

type HeaderProps = {
  title: string;
};

export default function Header({ title }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Header */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 w-full bg-white/95 backdrop-blur-sm z-50",
          "transition-all duration-300",
          "hidden lg:block",
          isScrolled ? "shadow-sm" : ""
        )}
      >
        <div className="h-20 border-b border-[#d0d0d0]">
          <div className="container mx-auto h-full px-4">
            <div className="flex items-center justify-between h-full">
              <Link href="/" className="w-[180px]">
                <Image
                  src="/images/header_log.png"
                  alt="Codist"
                  width={180} // 画像の適切な幅
                  height={32} // 比例した高さ
                  className="h-8 w-auto"
                />
              </Link>

              <nav className="flex items-center space-x-12">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-black text-base font-bold font-orbitron hover:text-[#f14e34] transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Breadcrumb Navigation */}
        {title !== "" && (
          <div className="border-b border-[#d0d0d0]">
            <div className="container mx-auto px-4">
              <nav className="py-3" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-2">
                  <li>
                    <Link href="/" className="text-gray-600 hover:text-primary">
                      HOME
                    </Link>
                  </li>
                  <li>
                    <span className="text-gray-400 mx-2">&gt;</span>
                  </li>
                  <li>
                    <span className="text-gray-900">{title}</span>
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Header */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 w-full bg-white/95 backdrop-blur-sm z-50",
          "transition-all duration-300",
          "lg:hidden",
          isScrolled ? "shadow-sm" : ""
        )}
      >
        <div className="h-20 border-b border-[#d0d0d0]">
          <div className="container mx-auto h-full px-4">
            <div className="flex items-center justify-between h-full">
              <Link href="/" className="w-[120px]">
                <Image
                  src="/images/header_log.png"
                  alt="Codist"
                  width={120} // 画像の適切な幅
                  height={24} // 比例した高さ
                  className="h-6 w-auto"
                />
              </Link>
              <button
                onClick={() => setIsOpen(true)}
                className="p-2"
                aria-label="メニュー"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {title !== "" && (
          <div className="border-b border-[#d0d0d0]">
            <div className="container mx-auto px-4">
              <nav className="py-3" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-2">
                  <li>
                    <Link href="/" className="text-gray-600 hover:text-primary">
                      HOME
                    </Link>
                  </li>
                  <li>
                    <span className="text-gray-400 mx-2">&gt;</span>
                  </li>
                  <li>
                    <span className="text-gray-900">メンバー紹介</span>
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 bg-primary z-50 lg:hidden",
          "transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 p-2 z-50"
          aria-label="閉じる"
        >
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <X className="w-6 h-6 text-primary" />
          </div>
        </button>

        <nav className="h-full flex flex-col justify-center px-12">
          <ul className="space-y-8">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-white text-4xl font-orbitron hover:opacity-80 transition-opacity block"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
