'use client';

import { notFound } from 'next/navigation';
import { products } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';
import { AddToCartButton } from '@/components/products/AddToCartButton';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import { useEffect } from 'react';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug);

  useEffect(() => {
    if (product) {
      try {
        const history = JSON.parse(localStorage.getItem('browsingHistory') || '[]');
        const newHistory = [product.id, ...history.filter((id: string) => id !== product.id)].slice(0, 10);
        localStorage.setItem('browsingHistory', JSON.stringify(newHistory));
      } catch (error) {
        console.error('Failed to update browsing history:', error);
      }
    }
  }, [product]);

  if (!product) {
    notFound();
  }

  const imagePlaceholders = product.images.map(id => PlaceHolderImages.find(p => p.id === id)).filter(Boolean);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src={imagePlaceholders[0]?.imageUrl || '/placeholder.svg'}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={imagePlaceholders[0]?.imageHint}
            />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-4">
            {imagePlaceholders.slice(1).map((placeholder, index) => (
              <div key={index} className="relative aspect-square w-full overflow-hidden rounded-md border">
                <Image
                  src={placeholder?.imageUrl || '/placeholder.svg'}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                  data-ai-hint={placeholder?.imageHint}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <Badge variant="secondary">{product.category}</Badge>
            <h1 className="text-3xl md:text-4xl font-headline font-bold mt-2">{product.name}</h1>
            <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center">
                    {[...Array(5)].map((_, i) => <Star key={i} className={`h-5 w-5 ${i < 4 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />)}
                </div>
                <span className="text-sm text-muted-foreground">(123 reviews)</span>
            </div>
          </div>
          <p className="text-lg text-muted-foreground">{product.description}</p>
          <div className="text-4xl font-bold">{formatPrice(product.price)}</div>
          
          <div className="bg-card p-4 rounded-lg border">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-semibold">Stock Status</h3>
                    <p className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-destructive'}`}>
                        {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                    </p>
                </div>
                 <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
