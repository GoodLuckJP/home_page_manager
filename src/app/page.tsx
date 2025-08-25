import FloatingContact from "@/components/homePage/FloatingContact";
import Footer from "@/components/homePage/Footer";
import Header from "@/components/homePage/Header";
import MeritSection from "@/components/homePage/MeritSection";
import RecruitSection from "@/components/homePage/RecruitSection";
import ServiceSection from "@/components/homePage/ServiceSection";
import WorkSection from "@/components/homePage/WorkSection";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header title="" />

      {/* Hero Section */}
      <section className="pt-[120px] pb-16 lg:pt-[160px] lg:pb-24 relative overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Desktop Version */}
          <div className="hidden lg:flex flex-row items-center justify-between relative z-10">
            <div className="w-[45%] space-y-10">
              <h1 className="text-left">
                <span className="text-[36px] font-bold font-noto leading-relaxed tracking-wider">
                  テクノロジーで<span className="text-[#f14e34]">思い</span>を
                  <span className="text-[#f14e34]">カタチ</span>に
                </span>
              </h1>

              <Image
                src="/images/logo.png"
                alt="モバイルアプリ開発"
                width={500} // 適切な幅を指定（任意に変更）
                height={272} // `h-68` に相当する値
                className="w-full h-68 object-cover transition-transform duration-300"
              />

              <div className="space-y-6">
                <div className="inline-flex">
                  <div className="bg-[#f14e34] px-2 py-2">
                    <p className="text-white text-2xl font-bold font-noto whitespace-nowrap">
                      Webアプリからシステム開発まで
                    </p>
                  </div>
                </div>
                <div className="inline-flex">
                  <div className="bg-[#f14e34] px-2 py-2">
                    <p className="text-white text-2xl font-bold font-noto whitespace-nowrap">
                      精鋭チームがトータルサポート
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="w-1/2 relative h-[600px]">
              {/* 大きな図形 */}
              <div className="absolute -top-40 right-32 w-48 h-48 bg-[#3d8582] rounded-full animate-fade-in" />
              <div className="absolute top-0 right-70 w-60 h-60 bg-[#6d5291] rounded-full animate-fade-in" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#3d8582] rounded-xl animate-fade-in" />
              <div className="absolute top-[20%] left-[70%] w-32 h-32 bg-[#f14e34] clip-triangle animate-fade-in" />

              {/* 中サイズの図形 */}
              <div className="absolute top-[50%] right-[20%] w-24 h-24 border-4 border-[#f14e34] rounded-full animate-fade-in" />
              <div className="absolute bottom-[35%] left-[10%] w-28 h-28 bg-[#f14e34] clip-triangle animate-fade-in" />
              <div className="absolute top-[50%] left-[40%] w-20 h-20 bg-[#3d8582] rounded-xl animate-fade-in" />

              {/* 小さな図形 */}
              <div className="absolute top-[10%] left-[90%] w-12 h-12 bg-[#f14e34] rounded-full animate-fade-in" />
              <div className="absolute top-[80%] right-[40%] w-14 h-14 bg-[#6d5291] rounded-xl animate-fade-in" />

              {/* 極小の図形 */}
              <div className="absolute top-[30%] right-[40%] w-8 h-8 border-2 border-[#f14e34] rounded-full animate-fade-in" />
              <div className="absolute bottom-[20%] right-[10%] w-10 h-10 bg-[#3d8582] clip-triangle animate-fade-in" />
              <div className="absolute top-[70%] left-[50%] w-6 h-6 bg-[#6d5291] rounded-xl animate-fade-in" />
            </div>
          </div>

          {/* Mobile Version */}
          <div className="lg:hidden relative z-10">
            <div className="relative">
              {/* Decorative Shapes */}
              <div className="absolute -top-32 left-0 w-24 h-24 bg-teal rounded-full -translate-x-1/4" />
              <div className="absolute -top-20 right-8 w-8 h-8 rounded-full border-2 border-purple" />
              <div className="absolute -top-12 right-20 w-8 h-8 border-2 border-teal" />
              <div className="absolute -top-20 left-32 w-12 h-12 bg-coral rounded" />

              {/* Content */}
              <div className="text-left mb-12 max-w-1xl ml-4">
                <h1 className="text-1xl md:text-3xl font-bold mb-8 mt-12">
                  テクノロジーで<span className="text-primary">思い</span>を
                  <span className="text-primary">カタチ</span>に
                </h1>

                <div className="mb-8">
                  <Image
                    src="/images/header_log.png"
                    alt="Codist"
                    width={240}
                    height={48}
                    className="h-12"
                  />
                </div>

                <div className="space-y-4 mt-8">
                  <div className="bg-primary inline-block px-2 py-2">
                    <p className="text-white text-lg font-bold whitespace-nowrap">
                      Webアプリからシステム開発まで
                    </p>
                  </div>
                  <div className="bg-primary inline-block px-2 py-2">
                    <p className="text-white text-lg font-bold whitespace-nowrap">
                      精鋭チームがトータルサポート
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Shapes */}
              <div className="absolute top-60 right-0 w-24 h-24 bg-purple rounded-full translate-x-1/4" />
              <div className="absolute top-64 left-12 w-10 h-10 bg-coral transform rotate-45" />
              <div className="absolute top-64 right-24 w-8 h-8 border-2 border-teal rounded-full" />
              <div className="absolute button left-32 w-6 h-6 bg-teal transform rotate-45" />
            </div>
          </div>
        </div>

        {/* Background Decorations */}
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <div className="absolute top-[10%] left-[5%] w-8 h-8 bg-[#f14e34] opacity-0 animate-fade-in rounded-full" />
          <div className="absolute top-[30%] right-[15%] w-12 h-12 bg-[#6d5291] opacity-0 animate-fade-in-delay-1 rounded-xl" />
          <div className="absolute bottom-[20%] left-[20%] w-10 h-10 bg-[#3d8582] opacity-0 animate-fade-in-delay-2 rounded-full" />
        </div>
      </section>

      {/* Service Section */}
      <ServiceSection />

      {/* Merit Section */}
      <MeritSection />

      {/* Work Section */}
      <WorkSection />

      {/* Recruit Section */}
      <RecruitSection />

      <FloatingContact />
      <Footer />
    </div>
  );
}
