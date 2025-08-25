import Image from "next/image";

const merits = [
  {
    image: "/images/merit_1.png",
    color: "#F14E34",
    title: ["お客様と対話を重ねて", "作り上げていきます"],
    description:
      "対話を通してお客様の想いや課題を深く理解し、\n本当に必要な機能や設計をご提案しています。",
  },
  {
    image: "/images/merit_2.png",
    color: "#6D5291",
    title: ["高度なスキルで", "システム全般対応可能です"],
    description:
      "経験豊富で実力のある少数精鋭のチームで、\nどんなものでもカタチにできることが弊社の強みです。",
  },
  {
    image: "/images/merit_3.png",
    color: "#3D8582",
    title: ["プロの目線から", "ガツガツ提案いたします"],
    description:
      "お客様の思いや考えを言語化し、\n具体的なシステムの形を積極的に提案させていただきます。",
  },
];

export default function MeritSection() {
  return (
    <section className="py-16 lg:py-24 relative overflow-hidden scroll-fade">
      <div className="container mx-auto px-4">
        {/* Decorative Dots */}
        <div className="absolute top-12 left-8 w-2 h-2 rounded-full bg-[#F14E34] animate-float" />
        <div className="absolute top-24 right-12 w-2 h-2 rounded-full bg-[#6D5291] animate-float-delay-1" />
        <div className="absolute bottom-12 left-1/4 w-2 h-2 rounded-full bg-[#3D8582] animate-float-delay-2" />
        <div className="absolute top-1/2 right-1/4 w-2 h-2 rounded-full bg-[#F14E34] animate-float" />
        <div className="absolute bottom-24 right-8 w-2 h-2 rounded-full bg-[#6D5291] animate-float-delay-1" />

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-medium font-orbitron mb-4">
            merit
          </h2>
          <h3 className="text-xl lg:text-2xl font-bold font-noto">
            Codistに依頼するメリット
          </h3>
        </div>

        {/* Merit Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {merits.map((merit, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-32 h-32 mb-6">
                <Image
                  src={merit.image}
                  alt="メリットのイラスト"
                  width={240}
                  height={240}
                  className="w-60 h-auto"
                />
              </div>
              {merit.title.map((line, lineIndex) => (
                <div
                  key={lineIndex}
                  className="bg-[#F14E34] text-white mb-2 px-4"
                  style={{ backgroundColor: merit.color }}
                >
                  <p className="text-xl font-bold font-noto">{line}</p>
                </div>
              ))}
              <p className="text-sm font-noto leading-relaxed whitespace-pre-line mt-4">
                {merit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
