'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Radio,
  Target,
  Clock,
  Award,
  AlertTriangle,
  Download,
  Calendar,
} from 'lucide-react';
import { useState } from 'react';

export default function ReportsPage() {
  const [timeRange, setTimeRange] = useState('30days');

  // Mock statistics data
  const stats = {
    totalMissions: 1250,
    completedThisMonth: 48,
    averageResponseTime: '2.3 hours',
    successRate: 98.4,
    activePilots: 350,
    totalEquipment: 425,
    avgRating: 4.8,
    criticalMissions: 15,
  };

  const monthlyData = [
    { month: 'Jan', missions: 95, pilots: 320 },
    { month: 'Fev', missions: 102, pilots: 325 },
    { month: 'Mar', missions: 118, pilots: 330 },
    { month: 'Abr', missions: 125, pilots: 335 },
    { month: 'Mai', missions: 132, pilots: 340 },
    { month: 'Jun', missions: 140, pilots: 345 },
    { month: 'Jul', missions: 138, pilots: 350 },
  ];

  const urgencyBreakdown = [
    { level: 'Crítico', count: 15, percentage: 25, color: 'bg-red-500' },
    { level: 'Alto', count: 20, percentage: 33, color: 'bg-orange-500' },
    { level: 'Médio', count: 18, percentage: 30, color: 'bg-yellow-500' },
    { level: 'Baixo', count: 7, percentage: 12, color: 'bg-green-500' },
  ];

  const typeBreakdown = [
    { type: 'Resposta a Emergências', count: 28, percentage: 35 },
    { type: 'Monitoramento de Incêndios', count: 18, percentage: 23 },
    { type: 'Avaliação de Inundações', count: 15, percentage: 19 },
    { type: 'Busca & Resgate', count: 12, percentage: 15 },
    { type: 'Outros', count: 7, percentage: 8 },
  ];

  const topPilots = [
    { name: 'João Silva', missions: 45, rating: 4.9, location: 'São Paulo' },
    { name: 'Maria Santos', missions: 38, rating: 4.8, location: 'Rio de Janeiro' },
    { name: 'Carlos Oliveira', missions: 35, rating: 4.7, location: 'Brasília' },
    { name: 'Ana Costa', missions: 32, rating: 4.9, location: 'Belo Horizonte' },
    { name: 'Pedro Lima', missions: 28, rating: 4.6, location: 'Porto Alegre' },
  ];

  const exportReport = () => {
    alert('📊 Exportar Relatório\n\nGerando relatório PDF abrangente com todas as análises, gráficos e tendências...\n\nO relatório será baixado em breve.');
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/50 backdrop-blur-sm mb-6">
              <BarChart3 className="h-5 w-5 text-purple-500" />
              <span className="text-sm font-semibold text-purple-500 uppercase tracking-wider">
                Análises & Insights
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Relatórios Consolidados
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Dashboard analítico abrangente com tendências, médias e métricas de desempenho
              de todas as operações de voo.
            </p>
          </div>
        </div>
      </section>

      {/* Controls */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Calendar className="h-5 w-5 text-gray-400" />
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[200px] bg-black/40 border-white/20 text-white">
                  <SelectValue placeholder="Período" />
                </SelectTrigger>
                <SelectContent className="bg-black/95 border-white/10">
                  <SelectItem value="7days">Últimos 7 Dias</SelectItem>
                  <SelectItem value="30days">Últimos 30 Dias</SelectItem>
                  <SelectItem value="90days">Últimos 90 Dias</SelectItem>
                  <SelectItem value="year">Este Ano</SelectItem>
                  <SelectItem value="all">Todo o Período</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={exportReport} className="bg-purple-600 hover:bg-purple-700">
              <Download className="h-4 w-4 mr-2" />
              Exportar Relatório Completo
            </Button>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">Indicadores-Chave de Desempenho</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="glass-effect border-white/10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">
                  Total de Missões
                </CardTitle>
                <Target className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.totalMissions}</div>
                <p className="text-xs text-green-500 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +{stats.completedThisMonth} este mês
                </p>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">
                  Tempo Médio de Resposta
                </CardTitle>
                <Clock className="h-4 w-4 text-amber-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.averageResponseTime}</div>
                <p className="text-xs text-green-500 flex items-center mt-1">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  15% mais rápido
                </p>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">
                  Taxa de Sucesso
                </CardTitle>
                <Award className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.successRate}%</div>
                <p className="text-xs text-green-500 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +2.1% de melhoria
                </p>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/10">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">
                  Avaliação Média
                </CardTitle>
                <Award className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-white">{stats.avgRating}/5.0</div>
                <p className="text-xs text-gray-400 mt-1">
                  Baseado em {stats.totalMissions} avaliações
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Mission Trends */}
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Tendências de Missões (Últimos 7 Meses)
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Conclusão mensal de missões e crescimento de pilotos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyData.map((data, index) => (
                    <div key={data.month}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-400">{data.month}</span>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-blue-400">{data.missions} missões</span>
                          <span className="text-amber-400">{data.pilots} pilotos</span>
                        </div>
                      </div>
                      <div className="flex gap-2 h-8">
                        <div className="flex-1 bg-gray-800 rounded overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-500"
                            style={{ width: `${(data.missions / 150) * 100}%` }}
                          />
                        </div>
                        <div className="flex-1 bg-gray-800 rounded overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-500"
                            style={{ width: `${(data.pilots / 350) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Urgency Breakdown */}
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Distribuição de Urgência
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Solicitações de voo por nível de prioridade
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {urgencyBreakdown.map((item) => (
                    <div key={item.level}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-white">{item.level}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-400">{item.count} solicitações</span>
                          <Badge variant="outline" className="text-xs">
                            {item.percentage}%
                          </Badge>
                        </div>
                      </div>
                      <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} transition-all duration-500`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Total de Solicitações Ativas</span>
                    <span className="text-2xl font-bold text-white">60</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mission Types */}
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Categorias de Missão
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Distribuição por tipo de missão
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {typeBreakdown.map((type, index) => (
                    <div
                      key={type.type}
                      className="flex items-center justify-between p-3 rounded-lg bg-black/20 border border-white/10"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white">{type.type}</div>
                          <div className="text-xs text-gray-400">{type.count} missões</div>
                        </div>
                      </div>
                      <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                        {type.percentage}%
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Performers */}
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Pilotos de Melhor Desempenho
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Maiores taxas de conclusão de missões
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topPilots.map((pilot, index) => (
                    <div
                      key={pilot.name}
                      className="flex items-center justify-between p-3 rounded-lg bg-black/20 border border-white/10"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                            index === 0
                              ? 'bg-gradient-to-br from-amber-500 to-yellow-500'
                              : index === 1
                              ? 'bg-gradient-to-br from-gray-400 to-gray-500'
                              : index === 2
                              ? 'bg-gradient-to-br from-orange-600 to-amber-700'
                              : 'bg-gradient-to-br from-blue-500 to-purple-500'
                          }`}
                        >
                          {index + 1}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-white">{pilot.name}</div>
                          <div className="text-xs text-gray-400">{pilot.location}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-amber-500">{pilot.missions}</div>
                        <div className="text-xs text-gray-400">★ {pilot.rating}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Metrics */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white text-lg">Utilização de Recursos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Pilotos Ativos</span>
                  <span className="text-white font-bold">{stats.activePilots}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total de Equipamentos</span>
                  <span className="text-white font-bold">{stats.totalEquipment}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Média de Equipamentos por Piloto</span>
                  <span className="text-white font-bold">
                    {(stats.totalEquipment / stats.activePilots).toFixed(1)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white text-lg">Cobertura Geográfica</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Estados Cobertos</span>
                  <span className="text-white font-bold">18/27</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Cidades Ativas</span>
                  <span className="text-white font-bold">142</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Taxa de Cobertura</span>
                  <span className="text-green-500 font-bold">67%</span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white text-lg">Métricas de Resposta</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Tempo Médio de Atribuição</span>
                  <span className="text-white font-bold">45 min</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Tempo Médio de Conclusão</span>
                  <span className="text-white font-bold">4.2 horas</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Missões Críticas</span>
                  <span className="text-red-500 font-bold">{stats.criticalMissions}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
