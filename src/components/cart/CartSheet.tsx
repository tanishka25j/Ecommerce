"use client";

import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { QuantitySelector } from "../ui/quantity-selector";
import { Separator } from "../ui/separator";
import { Trash2 } from "lucide-react";

export function CartSheet({ children }: { children: React.ReactNode }) {
  const { cartDetails, total, itemCount, dispatch } = useCart();

  const handleRemove = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  };

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
        <SheetHeader className="px-6">
          <SheetTitle>Cart ({itemCount})</SheetTitle>
        </SheetHeader>
        <Separator />
        {itemCount > 0 ? (
          <>
            <ScrollArea className="flex-1">
              <div className="flex flex-col gap-6 px-6 py-4">
              {cartDetails.map((item) => {
                const placeholder = PlaceHolderImages.find(p => p.id === item.images[0]);
                return (
                  <div key={item.id} className="flex items-start gap-4">
                    <div className="relative h-20 w-20 overflow-hidden rounded-md">
                      <Image
                        src={placeholder?.imageUrl || "/placeholder.svg"}
                        alt={item.name}
                        fill
                        className="object-cover"
                        data-ai-hint={placeholder?.imageHint}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm leading-tight">
                        <Link href={`/products/${item.slug}`} className="hover:underline">
                          {item.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
                      <div className="mt-2 flex items-center justify-between">
                         <QuantitySelector 
                            productId={item.id}
                            initialQuantity={item.quantity} 
                          />
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => handleRemove(item.id)}>
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Remove item</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
              </div>
            </ScrollArea>
            <Separator />
            <SheetFooter className="px-6 py-4 space-y-4">
                <div className="flex justify-between text-base font-semibold">
                    <p>Subtotal</p>
                    <p>{formatPrice(total)}</p>
                </div>
                <p className="text-sm text-muted-foreground">Shipping and taxes will be calculated at checkout.</p>
                <SheetClose asChild>
                    <Button asChild className="w-full" size="lg">
                        <Link href="/checkout">Proceed to Checkout</Link>
                    </Button>
                </SheetClose>
            </SheetFooter>
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center space-y-4">
            <h3 className="text-xl font-semibold">Your cart is empty</h3>
            <SheetClose asChild>
                <Button asChild variant="outline">
                    <Link href="/products">Start Shopping</Link>
                </Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
