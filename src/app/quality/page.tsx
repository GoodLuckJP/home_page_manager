import Footer from "@/components/homePage/Footer";
import Header from "@/components/homePage/Header";
import { baseUrl } from "@/lib/url";
import { Document } from "@/type/document";

async function getDocuments(): Promise<Document[]> {
  try {
    const response = await fetch(`${baseUrl}/api/documents?category=2`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch documents");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching documents:", error);
    return [];
  }
}

export default async function QualityPage() {
  const documents = await getDocuments();

  return (
    <div className="min-h-screen bg-white">
      <Header title="品質について" />

      <main className="pt-[132px]">
        <div className="border-b border-gray-200 pt-4">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto pb-8">
              <h2 className="text-4xl lg:text-5xl font-medium font-orbitron tracking-wider mb-2">
                QUALITY
              </h2>
              <h3 className="text-xl lg:text-2xl font-bold">品質について</h3>
            </div>
          </div>
        </div>

        <section className="pt-12 pb-24 px-4">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gray-100 rounded-lg p-8 lg:p-12">
                <div className="mb-12 text-base leading-relaxed">
                  <p className="mb-6">
                    お客様のニーズと期待に応える最高品質のソリューションをご提供し、お客様の発展に貢献していくことが、当社が担う社会的責務であり、また経営理念でもあります。当社は、この理念を実現するために、経営者並びにすべての従業員が一丸となってISO9001に準拠した品質マネジメントシステムを推進しています。
                  </p>
                  <p>
                    当社は、お客様満足度の向上と品質マネジメントシステムによる永続的な企業価値の向上を目指すため、ここに品質方針を定め、すべてのお客様に対し最高品質のソリューションをご提供することを宣言します。
                  </p>
                </div>
                {documents.map((doc, index) => (
                  <div key={doc.id} className={index > 0 ? "mt-12" : ""}>
                    <h4 className="flex items-center gap-2 text-xl font-bold mb-4">
                      <div className="w-1 h-6 bg-[#3D8582]"></div>
                      {doc.sequence}. {doc.title}
                    </h4>
                    <div
                      className="leading-relaxed prose prose-gray max-w-none preview-content"
                      dangerouslySetInnerHTML={{ __html: doc.content }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
