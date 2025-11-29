import { Heart, Star, ShoppingCart } from "lucide-react";
import { Product } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact";
}

export default function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const discountPercentage = product.discountedPrice
    ? Math.round(((product.price - product.discountedPrice) / product.price) * 100)
    : 0;

  return (
    <div className="group relative bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden h-full flex flex-col" dir="rtl">
      {/* Badges */}
      <div className="absolute top-2 right-2 z-10 flex flex-col gap-1">
        {discountPercentage > 0 && (
          <Badge className="bg-primary text-white font-bold px-2 py-1 text-xs rounded-md">
            {discountPercentage}٪ تخفیف
          </Badge>
        )}
      </div>

      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 p-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
        />
        {/* Quick Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Button className="w-full bg-primary hover:bg-primary/90 text-white gap-2" size="sm">
            <ShoppingCart className="w-4 h-4" />
            افزودن به سبد
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center gap-1 mb-2">
            <Star className="w-3 h-3 fill-accent text-accent" />
            <span className="text-xs text-gray-500 font-medium pt-1">{product.rating}</span>
        </div>
        
        <h3 className="text-sm font-bold text-gray-800 leading-relaxed line-clamp-2 mb-auto group-hover:text-primary transition-colors">
          {product.title}
        </h3>

        <div className="mt-4 space-y-1">
          {product.discountedPrice ? (
            <div className="flex flex-col items-end">
              <span className="text-gray-400 text-xs line-through decoration-red-400">
                {product.price.toLocaleString()}
              </span>
              <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500">تومان</span>
                <span className="text-lg font-black text-gray-900">
                  {product.discountedPrice.toLocaleString()}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-end">
               <div className="h-4"></div> {/* Spacer */}
               <div className="flex items-center gap-1">
                <span className="text-xs text-gray-500">تومان</span>
                <span className="text-lg font-black text-gray-900">
                  {product.price.toLocaleString()}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
