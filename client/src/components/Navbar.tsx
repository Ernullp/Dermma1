import { Search, ShoppingCart, User, Phone, Menu, ChevronDown, Heart, Home, Sparkles, Scissors, SprayCan, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { categories } from "@/lib/data";
import { Link, useLocation } from "wouter";

export default function Navbar() {
  const [location, setLocation] = useLocation();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 w-full border-b-2 border-primary/10" dir="rtl">
      {/* Top Bar */}
      <div className="bg-gray-50 border-b border-gray-100 text-xs py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-gray-500">
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary transition-colors">تماس با ما</a>
            <a href="#" className="hover:text-primary transition-colors">درباره ما</a>
            <a href="#" className="hover:text-primary transition-colors">پیگیری سفارش</a>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-3 h-3" />
            <span dir="ltr">021 - 12345678</span>
            <span className="mx-2">|</span>
            <span>پشتیبانی ۲۴ ساعته</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          {/* Mobile Menu & Logo */}
          <div className="flex items-center gap-3 md:gap-8">
            
            {/* Mobile Menu Implementation */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-white p-0" dir="rtl">
                 <div className="flex flex-col h-full">
                    <SheetHeader className="p-4 border-b border-gray-100">
                      <SheetTitle className="text-right flex items-center gap-2 text-primary font-black text-2xl">
                         درمارخ
                      </SheetTitle>
                    </SheetHeader>
                    
                    <div className="flex-1 overflow-y-auto py-4">
                       <nav className="flex flex-col space-y-1 px-2">
                          <Link href="/" onClick={() => (document.querySelector('[data-radix-collection-item]') as HTMLElement)?.click()}>
                             <span className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-pink-50 hover:text-primary rounded-lg cursor-pointer">
                                <Home className="w-5 h-5" />
                                خانه
                             </span>
                          </Link>
                          
                          <div className="px-4 py-2 text-xs font-bold text-gray-400 mt-4 mb-2">دسته بندی محصولات</div>
                          
                          {categories.map((cat) => (
                             <Link key={cat.id} href={`/category/${cat.id}`}>
                               <span className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-pink-50 hover:text-primary rounded-lg cursor-pointer group">
                                  {/* Icon logic mapping based on title or ID since I can't dynamic import easily in mock */}
                                  {cat.id === 1 && <Palette className="w-5 h-5 text-gray-400 group-hover:text-primary" />}
                                  {cat.id === 2 && <Sparkles className="w-5 h-5 text-gray-400 group-hover:text-primary" />}
                                  {cat.id === 3 && <Scissors className="w-5 h-5 text-gray-400 group-hover:text-primary" />}
                                  {cat.id === 4 && <SprayCan className="w-5 h-5 text-gray-400 group-hover:text-primary" />}
                                  {cat.id === 5 && <Heart className="w-5 h-5 text-gray-400 group-hover:text-primary" />}
                                  
                                  {cat.title}
                               </span>
                             </Link>
                          ))}

                          <div className="my-4 border-t border-gray-100"></div>

                          <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-pink-50 hover:text-primary rounded-lg">
                             <Phone className="w-5 h-5" />
                             تماس با ما
                          </a>
                          <a href="#" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-pink-50 hover:text-primary rounded-lg">
                             <User className="w-5 h-5" />
                             حساب کاربری
                          </a>
                       </nav>
                    </div>
                 </div>
              </SheetContent>
            </Sheet>

            <Link href="/">
               <div className="flex flex-col items-start cursor-pointer">
                 <h1 className="text-2xl md:text-3xl font-black text-primary tracking-tighter">درمارخ</h1>
                 <span className="text-[10px] md:text-xs text-gray-400 font-bold tracking-widest -mt-1">DERMAROKH</span>
               </div>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl relative">
            <Input 
              className="w-full bg-gray-100 border-none rounded-r-xl rounded-l-none h-12 pr-4 pl-12 focus-visible:ring-1 focus-visible:ring-primary focus-visible:bg-white transition-all"
              placeholder="جستجو در میان ۱۰۰۰+ محصول آرایشی..."
            />
            <Button className="absolute left-0 top-0 h-12 rounded-l-xl rounded-r-none bg-primary hover:bg-primary/90 w-12 p-0">
              <Search className="w-5 h-5 text-white" />
            </Button>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
             <Button variant="ghost" size="icon" className="hidden md:flex text-gray-600 hover:text-primary hover:bg-pink-50">
              <Heart className="w-6 h-6" />
            </Button>
            
            <div className="relative">
              <Button variant="outline" size="icon" className="rounded-xl h-10 w-10 md:h-12 md:w-12 border-gray-200 text-gray-700 hover:border-primary hover:text-primary">
                <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
              </Button>
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-primary text-white text-[10px] border-2 border-white">2</Badge>
            </div>

            <Button variant="outline" className="hidden md:flex gap-2 h-12 rounded-xl border-gray-200 hover:border-primary hover:bg-pink-50 hover:text-primary transition-all font-bold">
              <User className="w-5 h-5" />
              <span>ورود | ثبت نام</span>
            </Button>
          </div>
        </div>
        
        {/* Mobile Search (Visible only on mobile) */}
        <div className="mt-4 md:hidden relative">
           <Input 
              className="w-full bg-gray-100 border-none rounded-xl h-10 pr-4 pl-10"
              placeholder="جستجو..."
            />
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* Mega Menu (Desktop) */}
      <div className="hidden md:block border-t border-gray-100 bg-white">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-8 text-sm font-medium overflow-x-auto py-3">
            <div className="flex items-center gap-2 text-primary cursor-pointer border-b-2 border-primary pb-3 -mb-3 px-1">
               <Menu className="w-5 h-5" />
               <span>دسته بندی کالاها</span>
            </div>
            {categories.map((cat) => (
               <Link key={cat.id} href={`/category/${cat.id}`}>
                  <a className="text-gray-600 hover:text-primary py-3 whitespace-nowrap flex items-center gap-1">
                    {cat.title} <ChevronDown className="w-3 h-3" />
                  </a>
               </Link>
            ))}
            <div className="flex-grow"></div>
            <a href="#" className="text-accent font-bold py-3 whitespace-nowrap flex items-center gap-1">
               پیشنهادات شگفت‌انگیز
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
