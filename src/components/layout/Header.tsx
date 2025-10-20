'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Search, ShoppingCart, User } from 'lucide-react';
import { CloudCube } from '@/components/icons';
import { useCart } from '@/hooks/use-cart';
import { CartSheet } from '@/components/cart/CartSheet';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/account/orders', label: 'My Orders' },
];

export function Header() {
  const { itemCount } = useCart();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <CloudCube className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              Cloud Commerce
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'transition-colors hover:text-foreground/80',
                  pathname === link.href ? 'text-foreground' : 'text-foreground/60'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Nav */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
             <Link href="/" className="mr-6 flex items-center space-x-2">
              <CloudCube className="h-6 w-6 text-primary" />
              <span className="font-bold sm:inline-block font-headline">
                Cloud Commerce
              </span>
            </Link>
            <div className="flex flex-col space-y-4 mt-6">
                {navLinks.map((link) => (
                <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                        'text-lg font-medium transition-colors hover:text-primary',
                        pathname === link.href ? 'text-foreground' : 'text-muted-foreground'
                    )}
                >
                    {link.label}
                </Link>
                ))}
            </div>
          </SheetContent>
        </Sheet>
        
        {/* Mobile Header Title */}
        <div className="flex md:hidden justify-center flex-1">
            <Link href="/" className="flex items-center space-x-2">
                <CloudCube className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline">Cloud Commerce</span>
            </Link>
        </div>


        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden sm:block w-full max-w-xs">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search products..." className="pl-9" />
            </div>
          </div>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/account">
                <User className="h-5 w-5" />
                <span className="sr-only">Account</span>
            </Link>
          </Button>

          <CartSheet>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
              <span className="sr-only">Shopping Cart</span>
            </Button>
          </CartSheet>
        </div>
      </div>
    </header>
  );
}
