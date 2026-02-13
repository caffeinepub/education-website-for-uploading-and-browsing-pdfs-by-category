import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { BookOpen, FolderTree, Menu, Phone, Shield } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useState } from 'react';
import LoginButton from './auth/LoginButton';
import { useAdminGuard } from '../hooks/useAdminGuard';

export default function BrandHeader() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { isAdmin } = useAdminGuard();

  const navItems = [
    { label: 'Home', path: '/', icon: BookOpen },
    { label: 'Browse', path: '/browse', icon: FolderTree },
    { label: 'Contact', path: '/contact', icon: Phone },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img
            src="/assets/generated/edu-logo.dim_512x512.png"
            alt="Junior PDF Hub Logo"
            className="h-10 w-10"
          />
          <span className="font-bold text-xl tracking-tight">Junior PDF Hub</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Button
              key={item.path}
              variant="ghost"
              onClick={() => navigate({ to: item.path })}
              className="gap-2"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Button>
          ))}
          {isAdmin && (
            <Button
              variant="outline"
              onClick={() => navigate({ to: '/admin' })}
              className="ml-2 gap-2"
            >
              <Shield className="h-4 w-4" />
              Admin
            </Button>
          )}
          <div className="ml-2">
            <LoginButton />
          </div>
        </nav>

        {/* Mobile Navigation */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="flex flex-col gap-4 mt-8">
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  variant="ghost"
                  onClick={() => {
                    navigate({ to: item.path });
                    setOpen(false);
                  }}
                  className="justify-start gap-2"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              ))}
              {isAdmin && (
                <Button
                  variant="outline"
                  onClick={() => {
                    navigate({ to: '/admin' });
                    setOpen(false);
                  }}
                  className="justify-start gap-2"
                >
                  <Shield className="h-4 w-4" />
                  Admin
                </Button>
              )}
              <div className="pt-4 border-t">
                <LoginButton />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
