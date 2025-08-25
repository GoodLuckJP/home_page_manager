"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Business } from "@/type/business";

type WorkSliderProps = {
  businesses: Business[];
  isMobile?: boolean;
};

export default function WorkSlider({
  businesses,
  isMobile = false,
}: WorkSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % businesses.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + businesses.length) % businesses.length
    );
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  if (isMobile) {
    return (
      <div className="relative">
        <div className="overflow-hidden min-h-[600px]">
          <div className="flex relative">
            {businesses.map((business, index) => (
              <div
                key={business.id}
                className={cn(
                  "transition-all duration-500 absolute w-full",
                  index === currentSlide
                    ? "opacity-100"
                    : "opacity-0 translate-x-full"
                )}
              >
                <div className="bg-white rounded-[20px] p-6">
                  <div className="flex flex-col gap-2 mb-4">
                    <div className="inline-flex items-center gap-2">
                      <div className="bg-tertiary text-white text-sm font-medium px-3 py-1 rounded">
                        業種：{business.industry}
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2">
                      <div className="bg-tertiary text-white text-sm font-medium px-3 py-1 rounded">
                        規模：{business.scale}
                      </div>
                    </div>
                  </div>

                  <h5 className="font-bold text-base my-4">{business.title}</h5>

                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-gray-900 font-bold mb-3 pb-2 border-b border-gray-200">
                        お客様の状況
                      </h4>
                      <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap break-words">
                        {business.status}
                      </p>
                    </div>

                    <div className="relative h-6 w-full flex justify-center">
                      <div className="absolute w-6 h-6 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-primary"></div>
                    </div>

                    <div className="bg-[#FFF5F3] rounded-lg p-4">
                      <h4 className="text-gray-900 font-bold mb-3 pb-2 border-b border-gray-200">
                        対応内容
                      </h4>
                      <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap break-words">
                        {business.response}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute inset-y-0 left-0 flex items-center">
          <button
            onClick={prevSlide}
            className="bg-white rounded-full p-2 shadow-lg transform -translate-x-1/2 hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center">
          <button
            onClick={nextSlide}
            className="bg-white rounded-full p-2 shadow-lg transform translate-x-1/2 hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {businesses.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-colors duration-200",
                index === currentSlide ? "bg-white" : "bg-white/30"
              )}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <div className="relative min-h-[600px]">
        {businesses.map((business, index) => (
          <div
            key={business.id}
            className={cn(
              "work-slide absolute w-full transition-all duration-500",
              index === currentSlide
                ? "opacity-100 translate-x-0"
                : index > currentSlide
                ? "opacity-0 translate-x-full"
                : "opacity-0 -translate-x-full"
            )}
          >
            <div className="bg-white rounded-lg p-6 lg:p-8 mb-8">
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-tertiary text-white px-4 py-1 rounded-full text-sm">
                  業種：{business.industry}
                </span>
                <span className="bg-tertiary text-white px-4 py-1 rounded-full text-sm">
                  規模：{business.scale}
                </span>
              </div>

              <h4 className="text-xl lg:text-2xl font-bold mb-6">
                {business.title}
              </h4>

              <div className="bg-gray-100 p-6 rounded-lg">
                <div className="flex items-start gap-4">
                  <h5 className="font-bold min-w-[120px]">お客様の状況</h5>
                  <p className="text-gray-700 whitespace-pre-wrap break-words">
                    {business.status}
                  </p>
                </div>
              </div>

              {/* Arrow Indicator - Made Larger */}
              <div className="relative h-12 w-full flex justify-center z-20">
                <div className="absolute w-40 h-8 border-l-[78px] border-l-transparent border-r-[78px] border-r-transparent border-t-[40px] border-t-primary"></div>
              </div>

              <div className="bg-[#FFEFEF] p-6 rounded-lg">
                <div className="flex items-start gap-4">
                  <h5 className="font-bold min-w-[120px]">対応内容</h5>
                  <p className="text-gray-700 whitespace-pre-wrap break-words">
                    {business.response}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="absolute bottom-0 right-0 flex gap-4 z-20">
        <button
          onClick={prevSlide}
          className="bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-tertiary"
          aria-label="前のプロジェクト"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-tertiary"
          aria-label="次のプロジェクト"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {businesses.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "w-2 h-2 rounded-full transition-all",
              index === currentSlide
                ? "bg-primary w-2"
                : "bg-gray-300 hover:bg-gray-400"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
