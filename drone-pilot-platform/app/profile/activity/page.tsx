'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Activity,
  Search,
  Filter,
  CheckCircle,
  Eye,
  Edit,
  Trash2,
  UserCheck,
  Radio,
  Target,
  Calendar,
  Clock,
  TrendingUp,
} from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'login' | 'profile_update' | 'verification' | 'equipment' | 'flight_request' | 'evaluation';
  action: string;
  description: string;
  timestamp: Date;
  status: 'success' | 'warning' | 'info';
  metadata?: string;
}

// Mock activity data
const mockActivities: ActivityItem[] = [
  {
    id: '1',
    type: 'login',
    action: 'Login Bem-sucedido',
    description: 'Login realizado do IP: 192.168.1.100',
    timestamp: new Date('2024-10-03T14:30:00'),
    status: 'success',
    metadata: 'Chrome no Windows',
  },
  {
    id: '2',
    type: 'verification',
    action: 'Usuário Verificado',
    description: 'Piloto verificado: João Silva',
    timestamp: new Date('2024-10-03T10:15:00'),
    status: 'success',
    metadata: 'ID do Piloto: 1',
  },
  {
    id: '3',
    type: 'flight_request',
    action: 'Solicitação de Voo Atualizada',
    description: 'Marcou "Avaliação de Enchente Emergencial" como concluída',
    timestamp: new Date('2024-10-03T09:45:00'),
    status: 'success',
    metadata: 'ID da Solicitação: fr1',
  },
  {
    id: '4',
    type: 'profile_update',
    action: 'Perfil Modificado',
    description: 'Informações pessoais atualizadas',
    timestamp: new Date('2024-10-02T16:20:00'),
    status: 'info',
    metadata: 'Alterado: Email, Telefone',
  },
  {
    id: '5',
    type: 'equipment',
    action: 'Equipamento Verificado',
    description: 'DJI Mavic 3 Enterprise aprovado',
    timestamp: new Date('2024-10-02T14:10:00'),
    status: 'success',
    metadata: 'ID do Equipamento: eq1',
  },
  {
    id: '6',
    type: 'login',
    action: 'Tentativa de Login Falhou',
    description: 'Senha inválida inserida',
    timestamp: new Date('2024-10-02T08:30:00'),
    status: 'warning',
    metadata: 'IP: 192.168.1.105',
  },
  {
    id: '7',
    type: 'evaluation',
    action: 'Avaliação Revisada',
    description: 'Relatório de avaliação de solicitação de voo visualizado',
    timestamp: new Date('2024-10-01T15:00:00'),
    status: 'info',
    metadata: 'Classificação: 5 estrelas',
  },
  {
    id: '8',
    type: 'verification',
    action: 'Organização Verificada',
    description: 'Defesa Civil de Campinas verificada',
    timestamp: new Date('2024-10-01T10:00:00'),
    status: 'success',
    metadata: 'ID da Organização: 3',
  },
  {
    id: '9',
    type: 'login',
    action: 'Login Bem-sucedido',
    description: 'Login realizado do IP: 192.168.1.100',
    timestamp: new Date('2024-10-01T08:00:00'),
    status: 'success',
    metadata: 'Chrome no Windows',
  },
  {
    id: '10',
    type: 'profile_update',
    action: 'Senha Alterada',
    description: 'Senha da conta atualizada',
    timestamp: new Date('2024-09-30T12:00:00'),
    status: 'success',
    metadata: 'Atualização de segurança',
  },
];

export default function MyActivityPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredActivities = mockActivities.filter((activity) => {
    const matchesSearch =
      activity.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || activity.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || activity.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'login':
        return UserCheck;
      case 'profile_update':
        return Edit;
      case 'verification':
        return CheckCircle;
      case 'equipment':
        return Radio;
      case 'flight_request':
        return Target;
      case 'evaluation':
        return Eye;
      default:
        return Activity;
    }
  };

  const getActivityColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-500';
      case 'warning':
        return 'text-amber-500';
      case 'info':
        return 'text-blue-500';
      default:
        return 'text-gray-500';
    }
  };

  const stats = {
    totalActivities: mockActivities.length,
    todayActivities: mockActivities.filter(
      (a) => a.timestamp.toDateString() === new Date().toDateString()
    ).length,
    thisWeek: mockActivities.filter(
      (a) => {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return a.timestamp >= weekAgo;
      }
    ).length,
    successRate: (mockActivities.filter((a) => a.status === 'success').length / mockActivities.length * 100).toFixed(1),
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/50 backdrop-blur-sm mb-6">
              <Activity className="h-5 w-5 text-green-500" />
              <span className="text-sm font-semibold text-green-500 uppercase tracking-wider">
                Registro de Atividades
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Minhas Atividades
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Acompanhe todas as suas ações, logins e interações no sistema em um só lugar.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500 mb-1">{stats.totalActivities}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Total de Atividades</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-1">{stats.todayActivities}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Hoje</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-500 mb-1">{stats.thisWeek}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Esta Semana</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-500 mb-1">{stats.successRate}%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Taxa de Sucesso</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Card className="glass-effect border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Filtrar Atividades</CardTitle>
              <CardDescription className="text-gray-400">
                Pesquise e filtre seu histórico de atividades
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Pesquisar atividades..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-black/40 border-white/20 text-white"
                  />
                </div>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="bg-black/40 border-white/20 text-white">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Tipo de Atividade" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/95 border-white/10">
                    <SelectItem value="all">Todos os Tipos</SelectItem>
                    <SelectItem value="login">Logins</SelectItem>
                    <SelectItem value="profile_update">Atualizações de Perfil</SelectItem>
                    <SelectItem value="verification">Verificações</SelectItem>
                    <SelectItem value="equipment">Equipamento</SelectItem>
                    <SelectItem value="flight_request">Solicitações de Voo</SelectItem>
                    <SelectItem value="evaluation">Avaliações</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="bg-black/40 border-white/20 text-white">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/95 border-white/10">
                    <SelectItem value="all">Todos os Status</SelectItem>
                    <SelectItem value="success">Sucesso</SelectItem>
                    <SelectItem value="warning">Aviso</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="mt-4 text-sm text-gray-400">
                Mostrando {filteredActivities.length} de {mockActivities.length} atividades
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Activity Timeline */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Card className="glass-effect border-white/10">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Linha do Tempo de Atividades
              </CardTitle>
              <CardDescription className="text-gray-400">
                Histórico cronológico de todas as suas ações
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredActivities.map((activity, index) => {
                  const Icon = getActivityIcon(activity.type);
                  const colorClass = getActivityColor(activity.status);

                  return (
                    <div
                      key={activity.id}
                      className="relative flex gap-4 p-4 rounded-lg bg-black/20 border border-white/10 hover:border-white/30 transition-all"
                    >
                      {/* Timeline line */}
                      {index < filteredActivities.length - 1 && (
                        <div className="absolute left-[31px] top-[60px] w-0.5 h-[calc(100%+1rem)] bg-white/10" />
                      )}

                      {/* Icon */}
                      <div className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-full bg-black/40 border-2 ${colorClass.replace('text-', 'border-')} flex items-center justify-center`}>
                        <Icon className={`h-5 w-5 ${colorClass}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-white font-semibold">{activity.action}</h3>
                            <p className="text-gray-400 text-sm mt-1">{activity.description}</p>
                            {activity.metadata && (
                              <p className="text-gray-500 text-xs mt-1">{activity.metadata}</p>
                            )}
                          </div>
                          <Badge
                            className={
                              activity.status === 'success'
                                ? 'bg-green-500/20 text-green-500 border-green-500/50'
                                : activity.status === 'warning'
                                ? 'bg-amber-500/20 text-amber-500 border-amber-500/50'
                                : 'bg-blue-500/20 text-blue-500 border-blue-500/50'
                            }
                          >
                            {activity.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {activity.timestamp.toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {activity.timestamp.toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {filteredActivities.length === 0 && (
                <div className="text-center py-16">
                  <Activity className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-400 mb-2">Nenhuma atividade encontrada</h3>
                  <p className="text-gray-500">Tente ajustar sua pesquisa ou filtros</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
