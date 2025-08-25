"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function FloatingContact() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile on mount and when window resizes
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // 1024px is the lg breakpoint
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Handle scroll
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;

      // Calculate how close to bottom (within 100px of bottom)
      const isNearBottom = documentHeight - (scrollTop + windowHeight) < 100;
      setIsVisible(!isNearBottom);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial position

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Desktop Version
  const DesktopContact = () => (
    <div
      className={`fixed bottom-0 left-0 right-0 bg-[#1A1A1A] text-white py-3 shadow-lg z-40 bg-opacity-70 ${
        isVisible ? "animate-fade-in" : "animate-fade-out"
      }`}
      id="footer"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between relative">
          <div className="flex items-center gap-6 flex-1">
            <div className="relative w-40">
              <Image
                src="/images/business_men.png"
                alt="ビジネスマンのイラスト"
                width={320} // w-80 に対応 (80 * 4)
                height={400} // 画像のアスペクト比に応じた高さを設定
                className="absolute -top-20"
              />
            </div>
            <div className="flex-1 text-center">
              <h2 className="text-lg font-medium">
                システムの不安・悩みごとを
                <br />
                ヒアリングさせていただきます。
              </h2>
            </div>
          </div>
          <Link
            href="/contact"
            className="bg-[#F14E34] hover:bg-[#F14E34]/90 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap text-base font-medium"
          >
            お問い合わせはこちら
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );

  // Mobile Version
  const MobileContact = () => (
    <div
      style={{ display: isVisible ? "block" : "none" }}
      className={`fixed bottom-0 left-0 right-0 bg-[#1A1A1A]/90 backdrop-blur-sm text-white py-4 z-40 ${
        isVisible ? "animate-fade-in" : "animate-fade-out"
      }`}
      id="footer"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center space-y-4">
          <p className="text-sm">
            システムの不安・悩みごとをヒアリングさせていただきます。
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg transition-colors"
          >
            <span className="text-sm font-medium">お問い合わせはこちら</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );

  return isMobile ? <MobileContact /> : <DesktopContact />;
}
