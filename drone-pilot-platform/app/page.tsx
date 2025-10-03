import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Plane, Users, Radio, Clock, MapPin, Target, Award } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="hero-drone-bg relative py-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/50 backdrop-blur-sm">
              <Shield className="h-5 w-5 text-amber-500" />
              <span className="text-sm font-semibold text-amber-500 uppercase tracking-wider">
                Plataforma de Resposta a Emergências
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Pilotos Voluntários de Drone
              <span className="block text-amber-500 mt-2">Versão 2.0</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Conectando operadores qualificados de drones com operações de defesa civil para resposta rápida a emergências,
              avaliação de desastres e missões de segurança pública.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/register/pilot">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-6 text-lg">
                  <Plane className="mr-2 h-5 w-5" />
                  Cadastrar como Piloto
                </Button>
              </Link>
              <Link href="/register/civil-defense">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg backdrop-blur-sm">
                  <Shield className="mr-2 h-5 w-5" />
                  Acesso Defesa Civil
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-amber-500 mb-2">350+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Pilotos Ativos</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-500 mb-2">1,250+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Missões Concluídas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-500 mb-2">98%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Taxa de Sucesso</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-purple-500 mb-2">24/7</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Cobertura</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Capacidades da Plataforma
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Recursos avançados projetados para implantação rápida e coordenação eficiente
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="glass-effect border-white/10 hover:border-amber-500/50 transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-amber-500/20 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-amber-500" />
                </div>
                <CardTitle className="text-white">Coordenação de Missões</CardTitle>
                <CardDescription className="text-gray-400">
                  Gerenciamento de solicitações de voo em tempo real com chat integrado e rastreamento de status
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-effect border-white/10 hover:border-green-500/50 transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-green-500" />
                </div>
                <CardTitle className="text-white">Operadores Verificados</CardTitle>
                <CardDescription className="text-gray-400">
                  Sistema abrangente de certificação de pilotos e verificação de equipamentos
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-effect border-white/10 hover:border-blue-500/50 transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
                  <Radio className="h-6 w-6 text-blue-500" />
                </div>
                <CardTitle className="text-white">Comunicação em Tempo Real</CardTitle>
                <CardDescription className="text-gray-400">
                  Sistema de mensagens integrado para coordenação instantânea entre equipes
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-effect border-white/10 hover:border-purple-500/50 transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-purple-500" />
                </div>
                <CardTitle className="text-white">Rastreamento de Localização</CardTitle>
                <CardDescription className="text-gray-400">
                  Correspondência geográfica de pilotos com áreas de resposta a emergências
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-effect border-white/10 hover:border-orange-500/50 transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-orange-500/20 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-orange-500" />
                </div>
                <CardTitle className="text-white">Resposta Rápida</CardTitle>
                <CardDescription className="text-gray-400">
                  Notificações automatizadas e roteamento de solicitações baseado em prioridade
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="glass-effect border-white/10 hover:border-red-500/50 transition-all duration-300">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-red-500/20 flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-red-500" />
                </div>
                <CardTitle className="text-white">Garantia de Qualidade</CardTitle>
                <CardDescription className="text-gray-400">
                  Sistema de avaliação pós-missão com métricas detalhadas de desempenho
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Como Funciona
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Processo simples e eficiente desde a solicitação até a conclusão da missão
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="relative">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-white font-bold text-2xl mb-6 shadow-lg shadow-amber-500/50">
                  1
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Registrar e Verificar</h3>
                <p className="text-gray-400">
                  Pilotos e unidades de defesa civil criam perfis e passam por verificação pelos administradores
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 text-white font-bold text-2xl mb-6 shadow-lg shadow-green-500/50">
                  2
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Solicitar Missão</h3>
                <p className="text-gray-400">
                  Defesa civil cria solicitações de voo com localização, urgência e capacidades necessárias
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 text-white font-bold text-2xl mb-6 shadow-lg shadow-blue-500/50">
                  3
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Executar e Avaliar</h3>
                <p className="text-gray-400">
                  Pilotos executam missões com coordenação em tempo real e enviam avaliações pós-voo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="relative py-24 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1508614999368-9260051292e5?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Pronto para Fazer a Diferença?
            </h2>
            <p className="text-xl text-gray-300">
              Junte-se à nossa rede de pilotos voluntários de drone e ajude a salvar vidas através de operações de resposta a emergências.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login">
                <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-6 text-lg">
                  Acessar Plataforma
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-6 text-lg backdrop-blur-sm">
                  Saiba Mais
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
