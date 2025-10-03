import Link from "next/link";
import { Shield, Plane, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/60 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Plane className="h-8 w-8 text-amber-500" />
                <Shield className="h-4 w-4 text-green-500 absolute -bottom-1 -right-1" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white">
                  Pilotos de Drone
                </span>
                <span className="text-xs text-amber-500 font-semibold -mt-1">
                  FORÇA VOLUNTÁRIA
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Conectando pilotos voluntários de drones com operações de defesa civil
              para resposta de emergência e segurança pública.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Links Rápidos
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-amber-500 text-sm transition-colors"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-gray-400 hover:text-amber-500 text-sm transition-colors"
                >
                  Como Funciona
                </Link>
              </li>
              <li>
                <Link
                  href="/pilots"
                  className="text-gray-400 hover:text-amber-500 text-sm transition-colors"
                >
                  Torne-se um Piloto
                </Link>
              </li>
              <li>
                <Link
                  href="/civil-defense"
                  className="text-gray-400 hover:text-amber-500 text-sm transition-colors"
                >
                  Para Defesa Civil
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Recursos
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/documentation"
                  className="text-gray-400 hover:text-amber-500 text-sm transition-colors"
                >
                  Documentação
                </Link>
              </li>
              <li>
                <Link
                  href="/guidelines"
                  className="text-gray-400 hover:text-amber-500 text-sm transition-colors"
                >
                  Diretrizes de Segurança
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-gray-400 hover:text-amber-500 text-sm transition-colors"
                >
                  Perguntas Frequentes
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  className="text-gray-400 hover:text-amber-500 text-sm transition-colors"
                >
                  Suporte
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contato
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4 text-amber-500" />
                <span>Brasília, DF - Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2024 Pilotos Voluntários de Drone. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6">
              <Link
                href="/privacy"
                className="text-sm text-gray-400 hover:text-amber-500 transition-colors"
              >
                Política de Privacidade
              </Link>
              <Link
                href="/terms"
                className="text-sm text-gray-400 hover:text-amber-500 transition-colors"
              >
                Termos de Serviço
              </Link>
              <Link
                href="/cookies"
                className="text-sm text-gray-400 hover:text-amber-500 transition-colors"
              >
                Política de Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
