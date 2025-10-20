'use client';

import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

export default function CheckoutPage() {
    const { cartDetails, total, itemCount, dispatch } = useCart();
    const router = useRouter();
    const { toast } = useToast();

    useEffect(() => {
        if (itemCount === 0) {
            router.push('/products');
        }
    }, [itemCount, router]);
    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: 'CLEAR_CART' });
        toast({
            title: "Order Placed!",
            description: "Thank you for your purchase. A confirmation has been sent to your email.",
        });
        router.push('/');
    };

    if (itemCount === 0) {
        return (
             <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
                <h1 className="text-2xl font-headline">Your cart is empty. Redirecting...</h1>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-headline font-bold mb-8 text-center">Checkout</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="order-2 lg:order-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>Shipping Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Address</Label>
                                    <Input id="address" required />
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="city">City</Label>
                                        <Input id="city" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="state">State</Label>
                                        <Input id="state" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="zip">ZIP Code</Label>
                                        <Input id="zip" required />
                                    </div>
                                </div>
                                <Separator />
                                <h3 className="text-lg font-semibold pt-4">Payment Details</h3>
                                <p className="text-sm text-muted-foreground">For demonstration purposes, payment details are not required.</p>
                                <Button type="submit" className="w-full" size="lg">
                                    Place Order
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
                <div className="order-1 lg:order-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                                {cartDetails.map(item => {
                                     const placeholder = PlaceHolderImages.find(p => p.id === item.images[0]);
                                    return (
                                        <div key={item.id} className="flex items-center gap-4">
                                            <div className="relative h-16 w-16 rounded-md overflow-hidden border">
                                                <Image src={placeholder?.imageUrl || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                                                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{item.quantity}</span>
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium leading-tight">{item.name}</p>
                                            </div>
                                            <p>{formatPrice(item.price * item.quantity)}</p>
                                        </div>
                                    );
                                })}
                            </div>
                            <Separator />
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>{formatPrice(total)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Taxes</span>
                                    <span>Calculated at next step</span>
                                </div>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
