import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/ProductCard";
import { products } from "@/lib/data";
import { ArrowRight } from "lucide-react";
import PersonalizedRecommendations from "@/components/ai/PersonalizedRecommendations";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col gap-12 md:gap-16 lg:gap-20">
      <section className="bg-card border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-16 md:py-24 lg:py-32">
            <div className="space-y-6 text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tighter text-primary">
                The Future of Commerce is in the Cloud.
              </h1>
              <p className="max-w-xl mx-auto lg:mx-0 text-lg text-muted-foreground">
                Discover a new era of online shopping. Blazing-fast, infinitely scalable, and intelligently personalized just for you. Welcome to Cloud Commerce.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="font-bold">
                  <Link href="/products">
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="#featured">
                    Explore Features
                  </Link>
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                  <div className="bg-secondary rounded-lg aspect-square shadow-sm animate-fade-in-up" style={{ animationDelay: '0.1s' }}></div>
                  <div className="bg-secondary rounded-lg aspect-square shadow-sm animate-fade-in-up" style={{ animationDelay: '0.2s' }}></div>
                  <div className="bg-secondary rounded-lg aspect-square shadow-sm animate-fade-in-up" style={{ animationDelay: '0.3s' }}></div>
                  <div className="bg-secondary rounded-lg aspect-square shadow-sm animate-fade-in-up" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 text-center">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Handpicked selection of our best-selling and most innovative cloud-themed products.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 mt-8">
          {featuredProducts.map((product, index) => (
            <div key={product.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms`}}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
         <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">View All Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
      </section>

      <PersonalizedRecommendations />

    </div>
  );
}
