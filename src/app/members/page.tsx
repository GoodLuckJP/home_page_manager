import Footer from "@/components/homePage/Footer";
import Header from "@/components/homePage/Header";
import { baseUrl } from "@/lib/url";
import Image from "next/image";

type Member = {
  id: number;
  name: string;
  position: string;
  message: string;
  image_path: string;
};

async function getPublicMembers(): Promise<Member[]> {
  try {
    const response = await fetch(`${baseUrl}/api/users/public`, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch members");
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching public members:", error);
    return [];
  }
}

export default async function MembersPage() {
  const members = await getPublicMembers();

  return (
    <div className="min-h-screen bg-white">
      <Header title="メンバー紹介" />

      <main className="pt-[132px]">
        <div className="border-b border-gray-200 pt-4">
          <div className="container mx-auto px-4">
            <div className="flex justify-center items-center gap-4 mb-4">
              <h2 className="text-4xl lg:text-6xl font-medium font-orbitron">
                MEMBER
              </h2>
              <Image
                src="/images/member_header.png"
                alt="Member Header"
                width={112} // `w-28` = `28 * 4`
                height={112} // `h-28` = `28 * 4`
                className="w-28 h-28"
              />
            </div>
            <div className="flex justify-center items-center mb-4">
              <h3 className="text-xl lg:text-2xl font-bold">メンバー紹介</h3>
            </div>
          </div>
        </div>

        <section className="pt-24 pb-24 px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {members.map((member) => (
              <div
                key={member.id}
                className="bg-[#3D8582] rounded-lg p-8 text-white"
              >
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-24 h-24 bg-white rounded-full flex-shrink-0 overflow-hidden">
                    <Image
                      src={member.image_path || "/images/default-avatar.png"}
                      alt={member.name}
                      width={96} // `w-24` = `24 * 4`
                      height={96} // `h-24` = `24 * 4`
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-2xl font-orbitron mb-2">
                      {member.name}
                    </h4>
                    <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm">
                      {member.position}
                    </span>
                  </div>
                </div>
                <p className="text-white/90 leading-relaxed whitespace-pre-wrap">
                  {member.message}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
