import { Facebook, Instagram, Twitter, Send, MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1: About */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-primary">درمارخ</h2>
            <p className="text-gray-400 text-sm leading-7 text-justify">
              درمارخ، مرجع تخصصی نقد و بررسی و فروش اینترنتی لوازم آرایشی و بهداشتی است. با درمارخ همیشه زیبا و درخشان بمانید. ما بهترین برندهای جهانی را برای شما گردآوری کرده‌ایم.
            </p>
            <div className="flex items-center gap-4 mt-4">
               <Button size="icon" variant="secondary" className="rounded-full bg-gray-800 hover:bg-primary hover:text-white border-none text-gray-400">
                 <Instagram className="w-5 h-5" />
               </Button>
               <Button size="icon" variant="secondary" className="rounded-full bg-gray-800 hover:bg-primary hover:text-white border-none text-gray-400">
                 <Twitter className="w-5 h-5" />
               </Button>
               <Button size="icon" variant="secondary" className="rounded-full bg-gray-800 hover:bg-primary hover:text-white border-none text-gray-400">
                 <Send className="w-5 h-5" />
               </Button>
            </div>
          </div>

          {/* Column 2: Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">دسترسی سریع</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">درباره ما</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">تماس با ما</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">وبلاگ آموزشی</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">قوانین و مقررات</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">پرسش‌های متداول</a></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">اطلاعات تماس</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>تهران، خیابان ولیعصر، بالاتر از میدان ونک، کوچه نگار، پلاک ۳</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span dir="ltr">021 - 88888888</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@dermarokh.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">عضویت در خبرنامه</h3>
            <p className="text-sm text-gray-400">برای اطلاع از آخرین تخفیف‌ها و جشنواره‌ها عضو شوید.</p>
            <div className="flex gap-2">
              <Input placeholder="ایمیل خود را وارد کنید" className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500" />
              <Button className="bg-primary hover:bg-primary/90">عضویت</Button>
            </div>
            <div className="flex gap-2 mt-6">
              {/* Trust Badges Placeholders */}
              <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center p-2 opacity-90 hover:opacity-100 transition-opacity cursor-pointer">
                 <img src="https://cdn.zarinpal.com/badges/trustLogo/1.svg" alt="Enamad" className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all" />
              </div>
              <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center p-2 opacity-90 hover:opacity-100 transition-opacity cursor-pointer">
                 <div className="text-xs text-black font-bold text-center">نشان ملی ثبت</div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-800 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>کلیه حقوق این وب‌سایت محفوظ و متعلق به فروشگاه اینترنتی درمارخ می‌باشد.</p>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white gap-2" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            بازگشت به بالا
            <ArrowUp className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
}
