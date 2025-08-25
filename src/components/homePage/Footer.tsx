"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

const legalLinks = [
  { name: "プライバシーポリシー", href: "/privacy" },
  { name: "品質について", href: "/quality" },
  { name: "情報セキュリティについて", href: "/security" },
];

export default function Footer() {
  return (
    <>
      {/* Contact Section */}
      <section className="bg-[#F14E34] py-8 ml-8 rounded-tl-[40px] rounded-bl-[40px] relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            {/* Left Content */}
            <div className="space-y-2">
              <p className="text-white text-xl">ご依頼・お問い合わせはこちら</p>
              <p className="text-white text-5xl font-orbitron">contact us</p>
            </div>

            {/* Right Content */}
            <div className="flex flex-col items-start gap-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-4 bg-white rounded-full px-8 py-3 group hover:bg-white/90 transition-colors"
              >
                <span className="text-[#F14E34] text-lg font-medium whitespace-nowrap">
                  問い合わせフォーム
                </span>
                <div className="bg-[#F14E34] rounded-full p-2">
                  <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
              <div className="text-left">
                <p className="text-white text-lg font-bold">株式会社codist</p>
                <p className="text-white text-sm">
                  530-0002 大阪市北区曽根崎新地1丁目13番22号
                  <br />
                  御堂筋フロントタワー
                </p>
              </div>
            </div>

            <div className="top-1/2 right-8">
              <Image
                src="/images/qr_code.png"
                alt="QRコード"
                width={128} // 32 * 4 = 128px
                height={128}
                className="w-32 h-32 bg-white p-2 rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-[#1A1A1A] pt-8 pb-8 mt-4">
        <div className="container mx-auto px-4">
          {/* Navigation */}
          <nav className="flex justify-center mb-16">
            <ul className="flex flex-wrap justify-center gap-8 lg:gap-12">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-white hover:text-[#F14E34] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal Links */}
          <div className="flex justify-center mb-12">
            <ul className="flex flex-wrap justify-center gap-8">
              {legalLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white hover:text-[#F14E34] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Logo and Copyright */}
          <div className="text-center">
            <div className="mb-6">
              <Image
                src="/images/footer_log.png"
                alt="Codist"
                width={60}
                height={48}
                className="h-12 mx-auto"
              />
            </div>
            <p className="text-sm text-white">&copy; Codist Co., Ltd.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
