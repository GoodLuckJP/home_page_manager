import Image from "next/image";

const companyInfo = [
  { label: "社名", value: "株式会社codist" },
  { label: "所在地", value: "530-0047 大阪府大阪市北区西天満6丁目4番地" },
  { label: "Mail", value: "helpdesk@codist.fun" },
  { label: "代表者", value: "三田村 雄介" },
  { label: "設立", value: "2023年12月25日" },
  {
    label: "事業内容",
    value: [
      "受託開発・SES事業",
      "システム関連教育事業",
      "DX支援・コンサルティング事業",
    ],
  },
];

export default function RecruitSection() {
  return (
    <section
      id="company"
      className="py-16 lg:py-24 relative overflow-hidden scroll-fade"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left Side: Company Information */}
          <div className="w-full lg:w-1/2 bg-gray-100 rounded-[40px] p-8 lg:p-12">
            <div className="mb-12">
              <h2 className="text-4xl lg:text-6xl font-medium font-orbitron mb-4">
                company
              </h2>
              <h3 className="text-xl lg:text-2xl font-bold font-noto">
                会社概要
              </h3>
            </div>

            <div className="space-y-8">
              {companyInfo.map((info, index) => (
                <div key={index} className="border-b border-gray-200 pb-4">
                  <div className="grid grid-cols-[120px,1fr] gap-8">
                    <span className="font-bold text-gray-900">
                      {info.label}
                    </span>
                    {Array.isArray(info.value) ? (
                      <div className="flex flex-col gap-2">
                        {info.value.map((item, i) => (
                          <span key={i} className="text-gray-600">
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-gray-600 whitespace-pre-line">
                        {info.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: CEO Message */}
          <div className="w-full lg:w-1/2 bg-[#3D8582] rounded-[40px] p-8 lg:p-12 text-white relative">
            <div className="flex flex-col items-center text-center mb-12">
              <div className="w-40 h-40 bg-white rounded-full mb-6 overflow-hidden relative">
                <Image src="/images/members/mitamura.png" alt="CEO" fill />
              </div>
              <div className="space-y-2">
                <h4 className="text-3xl font-orbitron">YUSUKE MITAMURA</h4>
                <p className="text-lg">代表者</p>
              </div>
            </div>

            <div className="space-y-6 text-white/90 mb-12">
              <p>
                私たちcodistは、Webアプリケーション開発を中心としたスペシャリスト集団です。
              </p>
              <p>
                新しい知識を吸収すること、仕事に全力を尽くすこと、そして遊び心を忘れないこと—すべてを心から楽しむことで、最高の成果を生み出します。
              </p>
              <p>
                その想いは、私たちのドメイン「codist.fun」にも込められています。
              </p>
              <p>
                お客様との対話を重ね、信頼関係を築くことで、独創的で価値あるシステムを構築します。
              </p>
              <p>
                「codistに任せてよかった」とお客様から言っていただける瞬間が、私たちにとって最大の喜びであり、さらなる挑戦への原動力です。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
