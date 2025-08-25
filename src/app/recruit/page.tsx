import Footer from "@/components/homePage/Footer";
import Header from "@/components/homePage/Header";
import { Recruitment } from "@/type/recuitment";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

async function getRecruitment(): Promise<Recruitment> {
  try {
    const baseUrl = process.env.API_URL || "";
    const response = await fetch(`${baseUrl}/api/recruitment`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch recruitment");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching recruitment:", error);
    return {
      id: 0,
      job_title: "",
      job_description: "",
      salary: "",
      allowances: "",
      work_location: "",
      benefits: "",
    };
  }
}

export default async function RecruitPage() {
  const recruitment = await getRecruitment();

  return (
    <div className="min-h-screen bg-white">
      <Header title="採用情報" />

      <main className="pt-[132px]">
        <div className="border-b border-gray-200 pt-4">
          <div className="container mx-auto px-4">
            <div className="flex justify-center items-center gap-4 mb-4">
              <h2 className="text-4xl lg:text-6xl font-medium font-orbitron">
                RECRUIT
              </h2>
              <Image
                src="/images/recruit_header.png"
                alt="リクルートイラスト"
                className="w-28 h-28"
                width={0}
                height={0}
              />
            </div>
            <div className="flex justify-center items-center mb-4">
              <h3 className="text-xl lg:text-2xl font-bold">採用情報</h3>
            </div>
          </div>
        </div>

        {/* Desktop Version */}
        <section className="pt-24 pb-24 px-4 hidden lg:block">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="bg-[#3D8582] rounded-lg p-8 lg:p-12 text-white">
                <h4 className="text-2xl font-bold text-center mb-12">
                  募集要項
                </h4>

                <div className="space-y-8">
                  {/* 募集職種 */}
                  <div className="border-b border-white/20 pb-8">
                    <div className="grid grid-cols-[200px,1fr] gap-4">
                      <h5 className="text-lg font-bold">募集職種</h5>
                      <p className="text-white/90">{recruitment.job_title}</p>
                    </div>
                  </div>

                  {/* 仕事内容 */}
                  <div className="border-b border-white/20 pb-8">
                    <div className="grid grid-cols-[200px,1fr] gap-4">
                      <h5 className="text-lg font-bold">仕事内容</h5>
                      <p className="text-white/90 whitespace-pre-wrap">
                        {recruitment.job_description}
                      </p>
                    </div>
                  </div>

                  {/* 給与 */}
                  <div className="border-b border-white/20 pb-8">
                    <div className="grid grid-cols-[200px,1fr] gap-4">
                      <h5 className="text-lg font-bold">給与</h5>
                      <p className="text-white/90">{recruitment.salary}</p>
                    </div>
                  </div>

                  {/* 諸手当 */}
                  {recruitment.allowances && (
                    <div className="border-b border-white/20 pb-8">
                      <div className="grid grid-cols-[200px,1fr] gap-4">
                        <h5 className="text-lg font-bold">諸手当</h5>
                        <p className="text-white/90 whitespace-pre-wrap">
                          {recruitment.allowances}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* 勤務地 */}
                  <div className="border-b border-white/20 pb-8">
                    <div className="grid grid-cols-[200px,1fr] gap-4">
                      <h5 className="text-lg font-bold">勤務地</h5>
                      <p className="text-white/90">
                        {recruitment.work_location}
                      </p>
                    </div>
                  </div>

                  {/* 福利厚生 */}
                  {recruitment.benefits && (
                    <div className="pb-8">
                      <div className="grid grid-cols-[200px,1fr] gap-4">
                        <h5 className="text-lg font-bold">福利厚生</h5>
                        <p className="text-white/90 whitespace-pre-wrap">
                          {recruitment.benefits}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* エントリーボタン */}
                <div className="text-center mt-12">
                  <a
                    href="#entry"
                    className="inline-flex items-center gap-6 group"
                  >
                    <span className="text-white text-xl border-b-2 border-white">
                      エントリーはこちら
                    </span>
                    <div className="bg-[#F14E34] rounded-full p-3 group-hover:bg-[#F14E34]/90 transition-colors">
                      <ArrowRight className="w-6 h-6 text-white" />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Version */}
        <section className="pt-24 pb-24 px-4 lg:hidden">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="bg-tertiary text-white rounded-2xl p-8">
                <h4 className="text-2xl font-bold mb-12">募集要項</h4>

                <div className="space-y-8">
                  {/* 募集職種 */}
                  <div>
                    <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <div className="w-1 h-6 bg-white"></div>
                      募集職種
                    </h5>
                    <p className="leading-relaxed">{recruitment.job_title}</p>
                  </div>

                  {/* 仕事内容 */}
                  <div>
                    <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <div className="w-1 h-6 bg-white"></div>
                      仕事内容
                    </h5>
                    <p className="leading-relaxed whitespace-pre-wrap">
                      {recruitment.job_description}
                    </p>
                  </div>

                  {/* 給与 */}
                  <div>
                    <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <div className="w-1 h-6 bg-white"></div>
                      給与
                    </h5>
                    <p className="leading-relaxed">{recruitment.salary}</p>
                  </div>

                  {/* 諸手当 */}
                  {recruitment.allowances && (
                    <div>
                      <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <div className="w-1 h-6 bg-white"></div>
                        諸手当
                      </h5>
                      <p className="leading-relaxed whitespace-pre-wrap">
                        {recruitment.allowances}
                      </p>
                    </div>
                  )}

                  {/* 勤務地 */}
                  <div>
                    <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                      <div className="w-1 h-6 bg-white"></div>
                      勤務地
                    </h5>
                    <p className="leading-relaxed">
                      {recruitment.work_location}
                    </p>
                  </div>

                  {/* 福利厚生 */}
                  {recruitment.benefits && (
                    <div>
                      <h5 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <div className="w-1 h-6 bg-white"></div>
                        福利厚生
                      </h5>
                      <p className="leading-relaxed whitespace-pre-wrap">
                        {recruitment.benefits}
                      </p>
                    </div>
                  )}
                </div>

                {/* エントリーボタン */}
                <div className="text-center mt-12">
                  <a
                    href="#entry"
                    className="inline-flex items-center gap-4 group"
                  >
                    <span className="text-xl border-b-2 border-white">
                      エントリーはこちら
                    </span>
                    <div className="bg-[#F14E34] p-3 rounded-full group-hover:bg-[#F14E34]/90 transition-colors">
                      <ArrowRight className="w-6 h-6" />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
