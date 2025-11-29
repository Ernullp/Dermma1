import { useRoute } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/data";
import { ChevronRight } from "lucide-react";
import { Link } from "wouter";

export default function CategoryPage() {
  const [match, params] = useRoute("/category/:id");
  const categoryId = params ? parseInt(params.id) : null;
  
  const category = categories.find(c => c.id === categoryId);
  
  // In a real app, we'd query by ID. Here we filter by exact string match or loose mapping
  // My data.ts uses string categories like 'آرایشی', but categories array has titles.
  // Let's map IDs to string categories for the mock data
  
  const categoryMapping: Record<number, string> = {
    1: 'آرایشی',
    2: 'مراقبت پوست',
    3: 'مراقبت مو',
    4: 'عطر و ادکلن',
    5: 'بهداشتی', // data.ts uses 'بهداشتی' for id 8, categories array has 'بهداشت شخصی'
  };
  
  const categoryName = categoryMapping[categoryId || 0] || (category ? category.title : '');
  
  // Filter products that match the category name (partial match to be safe with mock data)
  const categoryProducts = products.filter(p => 
    p.category.includes(categoryName) || (category && p.category.includes(category.title))
  );

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 font-sans" dir="rtl">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <p>دسته بندی یافت نشد</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans" dir="rtl">
      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
           <Link href="/" className="hover:text-primary">خانه</Link>
           <ChevronRight className="w-4 h-4" />
           <span className="text-gray-900 font-bold">{category.title}</span>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
           {/* Sidebar Filters (Mock) */}
           <aside className="w-full md:w-64 hidden md:block space-y-6">
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                 <h3 className="font-bold mb-4 pb-2 border-b border-gray-100">فیلترها</h3>
                 <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm text-gray-600">
                       <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                       فقط کالاهای موجود
                    </label>
                    <label className="flex items-center gap-2 text-sm text-gray-600">
                       <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                       تخفیف‌دارها
                    </label>
                 </div>
              </div>
           </aside>

           {/* Products Grid */}
           <div className="flex-1">
              <div className="flex items-center justify-between mb-6">
                 <h1 className="text-2xl font-black text-gray-800">{category.title}</h1>
                 <span className="text-sm text-gray-500">{categoryProducts.length} کالا</span>
              </div>

              {categoryProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                   {categoryProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                   ))}
                </div>
              ) : (
                <div className="bg-white p-12 rounded-xl border border-dashed border-gray-300 text-center text-gray-500">
                   محصولی در این دسته یافت نشد.
                </div>
              )}
           </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
