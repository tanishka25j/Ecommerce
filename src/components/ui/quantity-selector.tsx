'use client';

import React, { useState } from 'react';
import { Button } from './button';
import { Input } from './input';
import { useCart } from '@/hooks/use-cart';
import { Minus, Plus } from 'lucide-react';

interface QuantitySelectorProps {
    productId: string;
    initialQuantity: number;
}

export function QuantitySelector({ productId, initialQuantity }: QuantitySelectorProps) {
    const { dispatch } = useCart();
    const [quantity, setQuantity] = useState(initialQuantity);

    const handleQuantityChange = (newQuantity: number) => {
        const numQuantity = Math.max(0, newQuantity);
        setQuantity(numQuantity);
        dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity: numQuantity } });
    };

    return (
        <div className="flex items-center gap-1">
            <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuantityChange(quantity - 1)}
            >
                <Minus className="h-4 w-4" />
            </Button>
            <Input
                type="number"
                min="0"
                className="h-8 w-14 text-center"
                value={quantity}
                onChange={(e) => handleQuantityChange(parseInt(e.target.value, 10) || 0)}
            />
            <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuantityChange(quantity + 1)}
            >
                <Plus className="h-4 w-4" />
            </Button>
        </div>
    );
}
