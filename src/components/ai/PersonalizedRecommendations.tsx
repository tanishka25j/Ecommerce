'use client';

import { useEffect, useState } from 'react';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-product-recommendations';
import { products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { ProductCard } from '../products/ProductCard';
import { Button } from '../ui/button';
import { RefreshCw } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

export default function PersonalizedRecommendations() {
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = async () => {
    setLoading(true);
    setError(null);
    try {
      const browsingHistory = JSON.parse(localStorage.getItem('browsingHistory') || '[]');
      if (browsingHistory.length === 0) {
        // Recommend some random products if no history
        const randomProducts = [...products].sort(() => 0.5 - Math.random()).slice(0, 4);
        setRecommendedProducts(randomProducts);
        return;
      }

      const response = await getPersonalizedRecommendations({
        userId: 'anonymous-user',
        browsingHistory,
      });

      const recommended = response.recommendedProducts
        .map(id => products.find(p => p.id === id || p.slug === id))
        .filter((p): p is Product => Boolean(p))
        .slice(0, 4); // Limit to 4 recommendations
      
      setRecommendedProducts(recommended);
    } catch (e) {
      console.error(e);
      setError('Could not fetch recommendations.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  return (
    <section id="recommendations" className="bg-card border-t border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div className="space-y-2">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold">Just For You</h2>
                    <p className="text-muted-foreground max-w-2xl">
                        Products picked by our AI based on your recent activity.
                    </p>
                </div>
                <Button variant="outline" onClick={fetchRecommendations} disabled={loading}>
                    <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    Refresh
                </Button>
            </div>
            
            {error && <p className="text-destructive text-center">{error}</p>}
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                {loading ? (
                    Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="space-y-2">
                            <Skeleton className="h-64 w-full" />
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-6 w-1/4" />
                        </div>
                    ))
                ) : (
                    recommendedProducts.map((product, index) => (
                        <div key={product.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms`}}>
                          <ProductCard product={product} />
                        </div>
                    ))
                )}
            </div>
            {recommendedProducts.length === 0 && !loading && !error && (
              <div className="text-center py-10 col-span-full">
                <p className="text-muted-foreground">Start browsing to see personalized recommendations!</p>
              </div>
            )}
        </div>
    </section>
  );
}
