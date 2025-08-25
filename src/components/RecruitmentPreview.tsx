"use client";

import { RecruitmentFormData } from "@/type/recuitment";
import { ArrowRight } from "lucide-react";

type RecruitmentPreviewProps = {
  recruitment: RecruitmentFormData;
};

export default function RecruitmentPreview({
  recruitment,
}: RecruitmentPreviewProps) {
  return (
    <div className="pt-12 pb-12 px-4">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#3D8582] rounded-lg p-8 lg:p-12 text-white">
            <h4 className="text-2xl font-bold text-center mb-12">募集要項</h4>

            <div className="space-y-8">
              {/* 募集職種 */}
              <div className="border-b border-white/20 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-[200px,1fr] gap-4">
                  <h5 className="text-lg font-bold">募集職種</h5>
                  <p className="text-white/90">{recruitment.job_title}</p>
                </div>
              </div>

              {/* 仕事内容 */}
              <div className="border-b border-white/20 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-[200px,1fr] gap-4">
                  <h5 className="text-lg font-bold">仕事内容</h5>
                  <div className="text-white/90 whitespace-pre-wrap">
                    {recruitment.job_description}
                  </div>
                </div>
              </div>

              {/* 給与 */}
              <div className="border-b border-white/20 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-[200px,1fr] gap-4">
                  <h5 className="text-lg font-bold">給与</h5>
                  <p className="text-white/90">{recruitment.salary}</p>
                </div>
              </div>

              {/* 諸手当 */}
              {recruitment.allowances && (
                <div className="border-b border-white/20 pb-8">
                  <div className="grid grid-cols-1 lg:grid-cols-[200px,1fr] gap-4">
                    <h5 className="text-lg font-bold">諸手当</h5>
                    <div className="text-white/90 whitespace-pre-wrap">
                      {recruitment.allowances}
                    </div>
                  </div>
                </div>
              )}

              {/* 勤務地 */}
              <div className="border-b border-white/20 pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-[200px,1fr] gap-4">
                  <h5 className="text-lg font-bold">勤務地</h5>
                  <p className="text-white/90">{recruitment.work_location}</p>
                </div>
              </div>

              {/* 福利厚生 */}
              {recruitment.benefits && (
                <div className="pb-8">
                  <div className="grid grid-cols-1 lg:grid-cols-[200px,1fr] gap-4">
                    <h5 className="text-lg font-bold">福利厚生</h5>
                    <div className="text-white/90 whitespace-pre-wrap">
                      {recruitment.benefits}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* エントリーボタン */}
            <div className="text-center mt-12">
              <a href="#entry" className="inline-flex items-center gap-6 group">
                <span className="text-white text-xl border-b-2 border-white">
                  エントリーはこちら
                </span>
                <div className="bg-[#F14E34] rounded-full p-3 group-hover:bg-[#F14E34]/90 transition-colors">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
