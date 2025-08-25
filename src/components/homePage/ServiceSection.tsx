import Image from "next/image";

const services = [
  {
    title: "受託開発・SESの業務",
    color: "#F14E34",
    items: ["社内の業務支援システムの開発", "スマートフォンアプリの開発"],
  },
  {
    title: "システムの教育業務",
    color: "#6D5291",
    items: ["運用や保守のITリテラシー教育支援", "社員のプログラミング教育支援"],
  },
  {
    title: "DX支援業務",
    color: "#3D8582",
    items: ["システム運用のスマート化", "必要なシステムの選別・最適化"],
  },
];

export default function ServiceSection() {
  return (
    <section
      id="service"
      className="mx-4 lg:mx-12 bg-primary py-16 lg:py-24 relative overflow-hidden rounded-[20px] scroll-fade"
    >
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Side: Title and Images */}
          <div className="space-y-8">
            <div>
              <h2 className="text-white text-6xl font-medium font-orbitron mb-8">
                service
              </h2>
              <h3 className="text-white text-xl lg:text-2xl font-bold font-noto mb-20">
                事業内容
              </h3>

              <div className="text-white text-base lg:text-lg mb-12">
                <p>
                  Webアプリケーション開発を中心に、システム運用、DB設計・最適化、
                </p>
                <p>保守業務まで幅広いニーズに対応しています。</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="relative group overflow-hidden rounded-lg">
                <Image
                  src="/images/service_image_1.png"
                  alt="モバイルアプリ開発"
                  width={400}
                  height={300}
                  className="w-full h-68 object-cover transition-transform duration-300"
                />
              </div>
              <div className="relative group overflow-hidden rounded-lg">
                <Image
                  src="/images/service_image_2.png"
                  alt="システムサポート"
                  width={400}
                  height={300}
                  className="w-full h-68 object-cover transition-transform duration-300"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Service Cards */}
          <div className="space-y-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white/95 p-4 rounded-[10px] hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className="w-4 h-4 rounded-full mt-2"
                    style={{ backgroundColor: service.color }}
                  />
                  <h4
                    className="text-xl font-bold font-noto"
                    style={{ color: service.color }}
                  >
                    {service.title}
                  </h4>
                </div>
                <ul className="space-y-4 text-black font-bold">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex}>・{item}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Mobile Only Image */}
            <div className="p-8 flex justify-center lg:hidden">
              <Image
                src="/images/besiness_men_2.png"
                alt="ビジネスマンのイラスト"
                width={160}
                height={160}
                className="w-40 h-auto"
              />
            </div>
          </div>
        </div>

        {/* Desktop Only Image */}
        <div className="absolute right-0 top-3/4 -translate-y-1/2 transform hidden lg:block">
          <Image
            src="/images/besiness_men_2.png"
            alt="ビジネスマンのイラスト"
            width={240}
            height={240}
            className="w-60 h-auto"
          />
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white opacity-5 rounded-full" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-white opacity-5 rounded-full" />
    </section>
  );
}
