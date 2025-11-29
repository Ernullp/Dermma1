import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Slider from "@/components/Slider";
import ProductCard from "@/components/ProductCard";
import { banners, products, categories } from "@/lib/data";
import { Link } from "wouter";
import { Clock, ChevronLeft, Sparkles, Truck, ShieldCheck, RefreshCw, Palette, Scissors, SprayCan, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const amazingProducts = products.filter(p => p.isAmazing);
  const newestProducts = products.slice(0, 4); // Just taking first 4 for demo

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans" dir="rtl">
      <Navbar />

      <main className="flex-grow pb-12">
        {/* Hero Section */}
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Main Slider - 8 cols */}
            <div className="lg:col-span-8">
              <Slider slides={banners} />
            </div>
            {/* Side Banners - 4 cols */}
            <div className="hidden lg:grid lg:col-span-4 grid-rows-2 gap-4">
               <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-full">
                  <img src={banners[1].image} alt="Banner 1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
               </div>
               <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-full">
                  <img src={products[3].image} alt="Banner 2" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
               </div>
            </div>
          </div>
        </div>

        {/* Features / Trust Section */}
        <div className="container mx-auto px-4 mb-8">
           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3 justify-center text-gray-600">
                 <Truck className="w-8 h-8 text-primary/80" />
                 <div className="text-xs md:text-sm font-medium">
                    <p className="font-bold text-gray-900">ارسال سریع</p>
                    <p>به سراسر ایران</p>
                 </div>
              </div>
              <div className="flex items-center gap-3 justify-center text-gray-600">
                 <ShieldCheck className="w-8 h-8 text-primary/80" />
                 <div className="text-xs md:text-sm font-medium">
                    <p className="font-bold text-gray-900">ضمانت اصالت</p>
                    <p>کالای اورجینال</p>
                 </div>
              </div>
              <div className="flex items-center gap-3 justify-center text-gray-600">
                 <RefreshCw className="w-8 h-8 text-primary/80" />
                 <div className="text-xs md:text-sm font-medium">
                    <p className="font-bold text-gray-900">۷ روز ضمانت</p>
                    <p>بازگشت کالا</p>
                 </div>
              </div>
              <div className="flex items-center gap-3 justify-center text-gray-600">
                 <Sparkles className="w-8 h-8 text-primary/80" />
                 <div className="text-xs md:text-sm font-medium">
                    <p className="font-bold text-gray-900">مشاوره تخصصی</p>
                    <p>رایگان و آنلاین</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Amazing Offers Section */}
        <section className="mb-12 bg-gradient-to-r from-rose-600 to-pink-600 py-8 overflow-hidden relative">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
           <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                 {/* Sidebar for Amazing Section */}
                 <div className="w-full md:w-48 flex-shrink-0 flex flex-col items-center text-white text-center gap-4">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Heart_coraz%C3%B3n.svg/1200px-Heart_coraz%C3%B3n.svg.png" className="w-24 h-24 object-contain brightness-0 invert opacity-80" alt="Gift" />
                    <h2 className="text-2xl font-black">پیشنهاد<br/>شگفت‌انگیز</h2>
                    <div className="bg-white/20 rounded-lg p-2 backdrop-blur-sm w-full">
                       <div className="text-xs font-medium mb-1 opacity-80">زمان باقی‌مانده</div>
                       <div className="flex items-center justify-center gap-1 font-mono text-lg font-bold">
                          <span>05</span>:<span>12</span>:<span>43</span>
                       </div>
                    </div>
                    <Button variant="link" className="text-white hover:text-white/80 gap-1">
                       مشاهده همه <ChevronLeft className="w-4 h-4" />
                    </Button>
                 </div>

                 {/* Products Scroll */}
                 <div className="flex-grow w-full overflow-x-auto pb-4 scrollbar-hide">
                    <div className="flex gap-4 pr-4 md:pr-0 min-w-max">
                       {amazingProducts.map((product) => (
                          <div key={product.id} className="w-44 md:w-56 h-80">
                             <ProductCard product={product} />
                          </div>
                       ))}
                       {/* View More Card */}
                       <div className="w-32 h-80 bg-white/10 rounded-xl border-2 border-white/20 flex flex-col items-center justify-center text-white cursor-pointer hover:bg-white/20 transition-colors">
                          <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center mb-2">
                             <ChevronLeft className="w-6 h-6" />
                          </div>
                          <span className="font-bold">مشاهده همه</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Categories Grid */}
        <section className="container mx-auto px-4 mb-16">
           <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-primary rounded-full"></span>
              دسته‌بندی‌های محبوب
           </h2>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {categories.map((cat) => (
                 <Link key={cat.id} href={`/category/${cat.id}`}>
                    <div className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1 transition-all cursor-pointer group h-full">
                       <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          {cat.id === 1 && <Palette className="w-8 h-8" />}
                          {cat.id === 2 && <Sparkles className="w-8 h-8" />}
                          {cat.id === 3 && <Scissors className="w-8 h-8" />}
                          {cat.id === 4 && <SprayCan className="w-8 h-8" />}
                          {cat.id === 5 && <Heart className="w-8 h-8" />}
                       </div>
                       <h3 className="font-bold text-gray-700 group-hover:text-primary transition-colors">{cat.title}</h3>
                    </div>
                 </Link>
              ))}
           </div>
        </section>

        {/* Banners Strip */}
        <section className="container mx-auto px-4 mb-16">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden h-48 md:h-64 relative group cursor-pointer">
                 <img src={products[4].image} className="w-full h-full object-cover brightness-75 group-hover:brightness-100 transition-all duration-500" />
                 <div className="absolute inset-0 flex flex-col justify-center items-start p-8 text-white">
                    <span className="bg-accent text-black px-2 py-1 rounded text-xs font-bold mb-2">تخفیف ویژه</span>
                    <h3 className="text-2xl font-black mb-4">لوازم آرایشی لوکس</h3>
                    <Button variant="secondary" className="rounded-full">خرید کنید</Button>
                 </div>
              </div>
              <div className="rounded-2xl overflow-hidden h-48 md:h-64 relative group cursor-pointer">
                 <img src={products[5].image} className="w-full h-full object-cover brightness-75 group-hover:brightness-100 transition-all duration-500" />
                 <div className="absolute inset-0 flex flex-col justify-center items-start p-8 text-white">
                    <span className="bg-green-400 text-black px-2 py-1 rounded text-xs font-bold mb-2">گیاهی و ارگانیک</span>
                    <h3 className="text-2xl font-black mb-4">روتین پوستی سالم</h3>
                    <Button variant="secondary" className="rounded-full">خرید کنید</Button>
                 </div>
              </div>
           </div>
        </section>

        {/* New Products Grid */}
        <section className="container mx-auto px-4 mb-16">
           <div className="flex justify-between items-end mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                 <span className="w-2 h-8 bg-primary rounded-full"></span>
                 جدیدترین محصولات
              </h2>
              <Button variant="ghost" className="text-primary hover:text-primary/80 gap-1">
                 مشاهده همه <ChevronLeft className="w-4 h-4" />
              </Button>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {products.slice(0, 10).map((product) => (
                 <ProductCard key={product.id} product={product} />
              ))}
           </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
