import type { Business } from "@/type/business";
import WorkSlider from "./WorkSlider";

async function getBusinesses(): Promise<Business[]> {
  try {
    const baseUrl = process.env.API_URL || "";
    const response = await fetch(`${baseUrl}/api/business`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch businesses");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching businesses:", error);
    return [];
  }
}

export default async function WorkSection() {
  const businesses = await getBusinesses();

  return (
    <>
      {/* Desktop Version */}
      <section
        id="work"
        className="bg-tertiary py-4 lg:py-16 rounded-[20px] mx-4 lg:mx-8 mt-4 relative overflow-hidden scroll-fade hidden lg:block"
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:gap-12">
            {/* Title Section */}
            <div className="lg:w-1/3 mb-8 lg:mb-0">
              <h2 className="text-white text-4xl lg:text-6xl font-medium font-orbitron mb-4">
                work
              </h2>
              <h3 className="text-white text-xl lg:text-2xl font-bold font-noto mb-8">
                実績紹介
              </h3>
              <p className="text-white text-base lg:text-lg">
                これまで手がけてきたプロジェクトの中から、
                <br className="hidden lg:block" />
                お客様に高く評価いただいた事例をご紹介します。
              </p>
            </div>

            {/* Slider Section */}
            <div className="lg:w-2/3">
              <WorkSlider businesses={businesses} />
            </div>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white opacity-5 rounded-full transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-white opacity-5 rounded-full transform -translate-x-1/2 translate-y-1/2" />
      </section>

      {/* Mobile Version */}
      <section className="py-16 px-4 lg:hidden scroll-fade" id="work">
        <div className="container mx-auto">
          <div className="bg-tertiary rounded-lg p-8 relative max-w-xl mx-auto">
            {/* Title */}
            <div className="mb-8">
              <h2 className="text-white text-2xl font-orbitron mb-2">WORK</h2>
              <p className="text-white/90">実績紹介</p>
              <p className="text-white/80 text-sm mt-4">
                これまで手がけてきたプロジェクトの中から、お客様に広くお伝えしたい実績をご紹介します。
              </p>
            </div>

            {/* Mobile Slider */}
            <WorkSlider businesses={businesses} isMobile />
          </div>
        </div>
      </section>
    </>
  );
}
