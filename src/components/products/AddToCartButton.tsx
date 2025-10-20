"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { Product } from "@/lib/types";
import { ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AddToCartButtonProps {
    product: Product;
    quantity?: number;
}

export function AddToCartButton({ product, quantity = 1 }: AddToCartButtonProps) {
    const { dispatch } = useCart();
    const { toast } = useToast();
    const isOutOfStock = product.stock === 0;

    const handleAddToCart = () => {
        dispatch({ type: 'ADD_ITEM', payload: { id: product.id, quantity } });
        toast({
            title: "Added to cart",
            description: `${product.name} has been added to your cart.`,
        });
    };

    return (
        <Button onClick={handleAddToCart} disabled={isOutOfStock}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </Button>
    );
}
