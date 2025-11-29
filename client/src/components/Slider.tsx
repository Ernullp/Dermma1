import React, { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft } from "lucide-react";

interface SliderProps {
  slides: {
    id: number;
    image: string;
    title?: string;
    subtitle?: string;
  }[];
}

export default function Slider({ slides }: SliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, direction: 'rtl' }, [Autoplay({ delay: 4000 })])

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <div className="relative group rounded-2xl overflow-hidden shadow-lg border border-gray-100">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {slides.map((slide) => (
            <div className="flex-[0_0_100%] min-w-0 relative aspect-[16/7] md:aspect-[16/6]" key={slide.id}>
              <img
                src={slide.image}
                alt={slide.title || "Slide"}
                className="w-full h-full object-cover"
              />
              {(slide.title || slide.subtitle) && (
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center p-8 md:p-16">
                   <div className="text-white space-y-4 max-w-lg">
                      {slide.subtitle && (
                          <span className="inline-block px-3 py-1 bg-accent text-black font-bold text-xs md:text-sm rounded-full mb-2 animate-in slide-in-from-right fade-in duration-700">
                              {slide.subtitle}
                          </span>
                      )}
                      {slide.title && (
                          <h2 className="text-3xl md:text-5xl font-black leading-tight drop-shadow-lg animate-in slide-in-from-right fade-in duration-700 delay-150">
                              {slide.title}
                          </h2>
                      )}
                      <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-xl px-8 font-bold mt-4 animate-in slide-in-from-right fade-in duration-700 delay-300">
                          خرید کنید
                      </Button>
                   </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <Button 
        variant="secondary" 
        size="icon" 
        className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity rounded-full shadow-lg bg-white/80 hover:bg-white"
        onClick={scrollPrev}
      >
        <ChevronLeft className="w-6 h-6 text-gray-800" />
      </Button>

      <Button 
        variant="secondary" 
        size="icon" 
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity rounded-full shadow-lg bg-white/80 hover:bg-white"
        onClick={scrollNext}
      >
        <ChevronRight className="w-6 h-6 text-gray-800" />
      </Button>
    </div>
  )
}
