import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/lib/data";

export default function ProductsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-4 mb-8">
        <h1 className="text-4xl font-headline font-bold">All Products</h1>
        <p className="text-muted-foreground max-w-2xl">
          Browse our full collection of innovative and creative cloud-themed products.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
