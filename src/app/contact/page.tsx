"use client";

import Footer from "@/components/homePage/Footer";
import Header from "@/components/homePage/Header";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type FormData = {
  type: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  message: string;
};

const initialFormData: FormData = {
  type: "お仕事のご依頼",
  name: "",
  phone: "",
  email: "",
  company: "",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    console.log(formData);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      alert(
        "お問い合わせを受け付けました。担当者からご連絡させていただきます。"
      );
    } catch (error) {
      console.log(error);
      alert("エラーが発生しました。もう一度お試しください。");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header title="お問い合わせ" />

      <main className="pt-[132px]">
        <div className="border-b border-gray-200 pt-4">
          <div className="container mx-auto px-4">
            <div className="flex justify-center items-center gap-4 mb-4">
              <h2 className="text-4xl lg:text-6xl font-medium font-orbitron">
                CONTACT
              </h2>
              <Image
                src="/images/contact_header.png"
                alt="コンタクトヘッダー"
                className="w-28 h-28"
                width={112}
                height={112}
              />
            </div>
            <div className="flex justify-center items-center mb-4">
              <h3 className="text-xl lg:text-2xl font-bold">お問い合わせ</h3>
            </div>
          </div>
        </div>

        {/* Desktop Version */}
        <section className="pt-24 pb-24 px-4 hidden lg:block">
          <div className="container mx-auto">
            <div className="max-w-4xl mx-auto">
              <div className="bg-[#3D8582] rounded-lg p-8 lg:p-12 text-white">
                <div className="text-center mb-12">
                  <h4 className="text-2xl font-bold mb-4">
                    まずは御社のお悩みをお気軽にご相談ください
                  </h4>
                  <p className="text-white/90 leading-relaxed">
                    私たちは、お客様の課題やご要望に合わせた最適なシステムをご提供しております。
                    <br />
                    新規開発から既存システムの改善、運用サポートまで幅広く対応いたします。
                    <br />
                    ぜひお気軽にお問い合わせください。
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* お問い合わせ種別 */}
                  <div className="grid grid-cols-[200px_1fr] items-center gap-8">
                    <label className="flex items-center gap-2 whitespace-nowrap">
                      お問い合わせ種別
                      <span className="bg-[#F14E34] text-white text-xs px-2 py-0.5 rounded">
                        必須
                      </span>
                    </label>
                    <div className="flex gap-8">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="type"
                          value="お仕事のご依頼"
                          checked={formData.type === "お仕事のご依頼"}
                          onChange={handleChange}
                          required
                          className="text-[#F14E34] focus:ring-[#F14E34]"
                        />
                        <span>お仕事のご依頼</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="type"
                          value="エントリー"
                          checked={formData.type === "エントリー"}
                          onChange={handleChange}
                          className="text-[#F14E34] focus:ring-[#F14E34]"
                        />
                        <span>エントリー</span>
                      </label>
                    </div>
                  </div>

                  {/* お名前 */}
                  <div className="grid grid-cols-[200px_1fr] items-center gap-8">
                    <label className="flex items-center gap-2 whitespace-nowrap">
                      お名前
                      <span className="bg-[#F14E34] text-white text-xs px-2 py-0.5 rounded">
                        必須
                      </span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="例）山田 太郎"
                      className="w-full px-4 py-3 rounded bg-white/95 text-gray-900 placeholder-gray-500"
                      required
                    />
                  </div>

                  {/* 電話番号 */}
                  <div className="grid grid-cols-[200px_1fr] items-center gap-8">
                    <label className="flex items-center gap-2 whitespace-nowrap">
                      電話番号
                      <span className="bg-[#F14E34] text-white text-xs px-2 py-0.5 rounded">
                        必須
                      </span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="例）000-1234-5678"
                      className="w-full px-4 py-3 rounded bg-white/95 text-gray-900 placeholder-gray-500"
                      required
                    />
                  </div>

                  {/* メールアドレス */}
                  <div className="grid grid-cols-[200px_1fr] items-center gap-8">
                    <label className="flex items-center gap-2 whitespace-nowrap">
                      メールアドレス
                      <span className="bg-[#F14E34] text-white text-xs px-2 py-0.5 rounded">
                        必須
                      </span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="例）contact@codist.fun"
                      className="w-full px-4 py-3 rounded bg-white/95 text-gray-900 placeholder-gray-500"
                      required
                    />
                  </div>

                  {/* 会社名 */}
                  <div className="grid grid-cols-[200px_1fr] items-center gap-8">
                    <label className="flex items-center gap-2 whitespace-nowrap">
                      会社名
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="例）株式会社Codist"
                      className="w-full px-4 py-3 rounded bg-white/95 text-gray-900 placeholder-gray-500"
                    />
                  </div>

                  {/* お問い合わせ内容 */}
                  <div className="grid grid-cols-[200px_1fr] items-start gap-8">
                    <label className="flex items-center gap-2 whitespace-nowrap pt-3">
                      お問い合わせ内容
                      <span className="bg-[#F14E34] text-white text-xs px-2 py-0.5 rounded">
                        必須
                      </span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="お問い合わせ内容をご入力してください"
                      className="w-full px-4 py-3 rounded bg-white/95 text-gray-900 placeholder-gray-500 resize-none"
                      required
                    />
                  </div>

                  {/* 送信ボタン */}
                  <div className="text-center pt-8">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-[#F14E34] text-white px-16 py-4 rounded-lg font-bold hover:bg-[#F14E34]/90 transition-colors group"
                      disabled={isSubmitting}
                    >
                      送信する
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile Version */}
        <section className="pt-24 pb-24 px-4 lg:hidden">
          <div className="container mx-auto">
            <div className="max-w-3xl mx-auto">
              <div className="bg-tertiary text-white rounded-2xl p-8">
                <div className="text-center mb-12">
                  <h4 className="text-2xl font-bold mb-6">
                    まずは御社のお悩みを
                    <br />
                    お気軽にご相談ください
                  </h4>
                  <p className="text-white/90 leading-relaxed">
                    私たちは、お客様の課題やご要望に合わせた最適なシステムをご提供しております。
                    <br />
                    新規開発から既存システムの改善、運用サポートまで幅広く対応いたします。
                    <br />
                    ぜひお気軽にお問い合わせください。
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* お問い合わせ種別 */}
                  <div className="space-y-4">
                    <label className="block font-bold">
                      お問い合わせ種別
                      <span className="bg-primary text-white text-xs px-2 py-0.5 rounded ml-2">
                        必須
                      </span>
                    </label>
                    <div className="flex gap-8">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="type"
                          value="お仕事のご依頼"
                          checked={formData.type === "お仕事のご依頼"}
                          onChange={handleChange}
                          required
                          className="text-primary focus:ring-primary"
                        />
                        <span>お仕事のご依頼</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="type"
                          value="エントリー"
                          checked={formData.type === "エントリー"}
                          onChange={handleChange}
                          className="text-primary focus:ring-primary"
                        />
                        <span>エントリー</span>
                      </label>
                    </div>
                  </div>

                  {/* お名前 */}
                  <div className="space-y-4">
                    <label className="block font-bold">
                      お名前
                      <span className="bg-primary text-white text-xs px-2 py-0.5 rounded ml-2">
                        必須
                      </span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="例）山田 太郎"
                      className="w-full px-4 py-3 rounded-lg bg-white/95 text-gray-900 placeholder-gray-500"
                      required
                    />
                  </div>

                  {/* 電話番号 */}
                  <div className="space-y-4">
                    <label className="block font-bold">
                      電話番号
                      <span className="bg-primary text-white text-xs px-2 py-0.5 rounded ml-2">
                        必須
                      </span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="例）000-1234-5678"
                      className="w-full px-4 py-3 rounded-lg bg-white/95 text-gray-900 placeholder-gray-500"
                      required
                    />
                  </div>

                  {/* メールアドレス */}
                  <div className="space-y-4">
                    <label className="block font-bold">
                      メールアドレス
                      <span className="bg-primary text-white text-xs px-2 py-0.5 rounded ml-2">
                        必須
                      </span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="例）contact@codist.fun"
                      className="w-full px-4 py-3 rounded-lg bg-white/95 text-gray-900 placeholder-gray-500"
                      required
                    />
                  </div>

                  {/* 会社名 */}
                  <div className="space-y-4">
                    <label className="block font-bold">会社名</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="例）株式会社Codist"
                      className="w-full px-4 py-3 rounded-lg bg-white/95 text-gray-900 placeholder-gray-500"
                    />
                  </div>

                  {/* お問い合わせ内容 */}
                  <div className="space-y-4">
                    <label className="block font-bold">
                      お問い合わせ内容
                      <span className="bg-primary text-white text-xs px-2 py-0.5 rounded ml-2">
                        必須
                      </span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="お問い合わせ内容をご入力してください"
                      className="w-full px-4 py-3 rounded-lg bg-white/95 text-gray-900 placeholder-gray-500 resize-none"
                      required
                    />
                  </div>

                  {/* 送信ボタン */}
                  <div className="text-center pt-8">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-primary text-white px-16 py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors group"
                      disabled={isSubmitting}
                    >
                      送信する
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
