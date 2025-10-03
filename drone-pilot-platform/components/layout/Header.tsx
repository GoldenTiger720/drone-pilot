'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Shield, Plane, Menu, Bell } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl supports-[backdrop-filter]:bg-black/40">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative">
              <Plane className="h-8 w-8 text-amber-500 transition-transform group-hover:rotate-12" />
              <Shield className="h-4 w-4 text-green-500 absolute -bottom-1 -right-1" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white tracking-tight">
                Pilotos de Drone
              </span>
              <span className="text-xs text-amber-500 font-semibold -mt-1">
                FORÇA VOLUNTÁRIA
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-gray-300 hover:text-amber-500 transition-colors"
            >
              Painel
            </Link>
            <Link
              href="/flight-requests"
              className="text-sm font-medium text-gray-300 hover:text-amber-500 transition-colors"
            >
              Solicitações de Voo
            </Link>
            <Link
              href="/pilots"
              className="text-sm font-medium text-gray-300 hover:text-amber-500 transition-colors"
            >
              Pilotos
            </Link>
            <Link
              href="/equipment"
              className="text-sm font-medium text-gray-300 hover:text-amber-500 transition-colors"
            >
              Equipamentos
            </Link>
            <Link
              href="/reports"
              className="text-sm font-medium text-gray-300 hover:text-amber-500 transition-colors"
            >
              Relatórios
            </Link>
            <Link
              href="/admin/logs"
              className="text-sm font-medium text-gray-300 hover:text-amber-500 transition-colors"
            >
              Logs do Admin
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Button
              variant="ghost"
              size="icon"
              className="relative text-gray-300 hover:text-amber-500 hover:bg-white/10"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-600 rounded-full text-[10px] font-bold flex items-center justify-center">
                3
              </span>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-10 w-10 rounded-full ring-2 ring-amber-500/50 hover:ring-amber-500"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/avatars/user.jpg" alt="User" />
                    <AvatarFallback className="bg-gradient-to-br from-amber-500 to-orange-600 text-white font-bold">
                      JD
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 bg-black/95 border-white/10" align="end">
                <DropdownMenuLabel className="text-gray-300">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium text-white">João Silva</p>
                    <p className="text-xs text-gray-400">Administrador</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10" asChild>
                  <Link href="/profile/settings">Configurações de Perfil</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10" asChild>
                  <Link href="/profile/activity">Minha Atividade</Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10" asChild>
                  <Link href="/profile/security">Logs de Segurança</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem className="text-red-400 hover:text-red-300 hover:bg-white/10">
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-gray-300 hover:text-amber-500 hover:bg-white/10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-2 border-t border-white/10">
            <Link
              href="/dashboard"
              className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-amber-500 hover:bg-white/10 rounded transition-colors"
            >
              Painel
            </Link>
            <Link
              href="/flight-requests"
              className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-amber-500 hover:bg-white/10 rounded transition-colors"
            >
              Solicitações de Voo
            </Link>
            <Link
              href="/pilots"
              className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-amber-500 hover:bg-white/10 rounded transition-colors"
            >
              Pilotos
            </Link>
            <Link
              href="/equipment"
              className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-amber-500 hover:bg-white/10 rounded transition-colors"
            >
              Equipamentos
            </Link>
            <Link
              href="/reports"
              className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-amber-500 hover:bg-white/10 rounded transition-colors"
            >
              Relatórios
            </Link>
            <Link
              href="/admin/logs"
              className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-amber-500 hover:bg-white/10 rounded transition-colors"
            >
              Logs do Admin
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
