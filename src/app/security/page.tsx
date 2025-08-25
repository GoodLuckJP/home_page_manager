import Footer from "@/components/homePage/Footer";
import Header from "@/components/homePage/Header";
import { Document } from "@/type/document";

async function getDocuments(): Promise<Document[]> {
  try {
    const baseUrl = process.env.API_URL || "";
    const response = await fetch(`${baseUrl}/api/documents?category=3`, {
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

export default async function SecurityPage() {
  const documents = await getDocuments();

  return (
    <div className="min-h-screen bg-white">
      <Header title="品質について" />

      <main className="pt-[132px]">
        <div className="border-b border-gray-200 pt-4">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto pb-8">
              <h2 className="text-4xl lg:text-5xl font-medium font-orbitron tracking-wider mb-2">
                SECURITY
              </h2>
              <h3 className="text-xl lg:text-2xl font-bold">
                情報セキュリティについて
              </h3>
            </div>
          </div>
        </div>

        <section className="pt-12 pb-24 px-4">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gray-100 rounded-lg p-8 lg:p-12">
                <div className="mb-12 text-base leading-relaxed">
                  <p className="mb-6">
                    株式会社codist（以下、当社）は、当社の保有するすべての情報資産をセキュリティの脅威から保護し、お客様に安心・安全な情報サービスを提供するため、以下の「情報セキュリティ基本方針」に則り、事業活動を推進いたします。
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
