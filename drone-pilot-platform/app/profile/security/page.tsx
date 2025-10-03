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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Shield,
  Search,
  MapPin,
  Monitor,
  Smartphone,
  Tablet,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Key,
  Lock,
} from 'lucide-react';

interface SecurityLog {
  id: string;
  type: 'login' | 'logout' | 'password_change' | 'failed_attempt' | '2fa_enabled' | '2fa_disabled';
  action: string;
  ipAddress: string;
  location: string;
  device: string;
  browser: string;
  timestamp: Date;
  status: 'success' | 'failed' | 'warning';
}

// Mock security logs
const mockSecurityLogs: SecurityLog[] = [
  {
    id: '1',
    type: 'login',
    action: 'Login Bem-Sucedido',
    ipAddress: '192.168.1.100',
    location: 'São Paulo, Brasil',
    device: 'Desktop',
    browser: 'Chrome 118.0',
    timestamp: new Date('2024-10-03T14:30:00'),
    status: 'success',
  },
  {
    id: '2',
    type: 'login',
    action: 'Login Bem-Sucedido',
    ipAddress: '192.168.1.100',
    location: 'São Paulo, Brasil',
    device: 'Desktop',
    browser: 'Chrome 118.0',
    timestamp: new Date('2024-10-03T08:15:00'),
    status: 'success',
  },
  {
    id: '3',
    type: 'failed_attempt',
    action: 'Tentativa de Login Falhada',
    ipAddress: '192.168.1.105',
    location: 'Desconhecido',
    device: 'Desktop',
    browser: 'Firefox 119.0',
    timestamp: new Date('2024-10-02T23:45:00'),
    status: 'failed',
  },
  {
    id: '4',
    type: 'logout',
    action: 'Logout',
    ipAddress: '192.168.1.100',
    location: 'São Paulo, Brasil',
    device: 'Desktop',
    browser: 'Chrome 118.0',
    timestamp: new Date('2024-10-02T18:00:00'),
    status: 'success',
  },
  {
    id: '5',
    type: 'password_change',
    action: 'Senha Alterada',
    ipAddress: '192.168.1.100',
    location: 'São Paulo, Brasil',
    device: 'Desktop',
    browser: 'Chrome 118.0',
    timestamp: new Date('2024-10-01T12:30:00'),
    status: 'success',
  },
  {
    id: '6',
    type: '2fa_enabled',
    action: 'Autenticação de Dois Fatores Ativada',
    ipAddress: '192.168.1.100',
    location: 'São Paulo, Brasil',
    device: 'Desktop',
    browser: 'Chrome 118.0',
    timestamp: new Date('2024-09-30T15:20:00'),
    status: 'success',
  },
  {
    id: '7',
    type: 'login',
    action: 'Login Bem-Sucedido',
    ipAddress: '192.168.1.100',
    location: 'São Paulo, Brasil',
    device: 'Mobile',
    browser: 'Safari 16.0',
    timestamp: new Date('2024-09-29T10:00:00'),
    status: 'success',
  },
  {
    id: '8',
    type: 'failed_attempt',
    action: 'Tentativa de Login Falhada',
    ipAddress: '203.45.67.89',
    location: 'Desconhecido',
    device: 'Desktop',
    browser: 'Chrome 117.0',
    timestamp: new Date('2024-09-28T03:15:00'),
    status: 'failed',
  },
];

export default function SecurityLogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredLogs = mockSecurityLogs.filter((log) => {
    const matchesSearch =
      log.ipAddress.includes(searchTerm) ||
      log.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.device.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.browser.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || log.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getDeviceIcon = (device: string) => {
    if (device.toLowerCase().includes('mobile')) return Smartphone;
    if (device.toLowerCase().includes('tablet')) return Tablet;
    return Monitor;
  };

  const stats = {
    totalSessions: mockSecurityLogs.filter(l => l.type === 'login' && l.status === 'success').length,
    failedAttempts: mockSecurityLogs.filter(l => l.type === 'failed_attempt').length,
    uniqueIPs: new Set(mockSecurityLogs.map(l => l.ipAddress)).size,
    lastLogin: mockSecurityLogs.filter(l => l.type === 'login' && l.status === 'success')[0]?.timestamp,
  };

  const exportLogs = () => {
    alert('📥 Exportação de Registros de Segurança\n\nBaixando seus registros de segurança pessoais como CSV...\n\nO arquivo incluirá todas as tentativas de login, endereços IP e informações de dispositivos.');
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/50 backdrop-blur-sm mb-6">
              <Shield className="h-5 w-5 text-red-500" />
              <span className="text-sm font-semibold text-red-500 uppercase tracking-wider">
                Monitoramento de Segurança
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Registros de Segurança
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Monitore todas as tentativas de login, acessos de dispositivos e eventos de segurança da sua conta.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-1">{stats.totalSessions}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Sessões Totais</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-500 mb-1">{stats.failedAttempts}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Tentativas Falhadas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500 mb-1">{stats.uniqueIPs}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">IPs Únicos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-500 mb-1">
                {stats.lastLogin?.toLocaleDateString()}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Último Login</div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Alerts */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          {stats.failedAttempts > 0 && (
            <Card className="glass-effect border-red-500/30 bg-red-500/5 mb-6">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-1">Alerta de Segurança</h3>
                    <p className="text-gray-300 text-sm">
                      Detectamos {stats.failedAttempts} tentativa(s) de login falhada(s) na sua conta.
                      Se não foi você, altere sua senha imediatamente.
                    </p>
                  </div>
                  <Button variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10">
                    Proteger Conta
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Lock className="h-5 w-5" />
                  Sessão Atual
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Endereço IP</span>
                  <span className="text-white font-mono">192.168.1.100</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Localização</span>
                  <span className="text-white">São Paulo, Brasil</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Dispositivo</span>
                  <span className="text-white">Desktop (Chrome)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Iniciada</span>
                  <span className="text-white">{stats.lastLogin?.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Configurações de Segurança
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Autenticação de Dois Fatores</span>
                  <Badge className="bg-green-500/20 text-green-500 border-green-500/50">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Ativada
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Força da Senha</span>
                  <Badge className="bg-green-500/20 text-green-500 border-green-500/50">
                    Forte
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Última Alteração de Senha</span>
                  <span className="text-white text-sm">1 de Out, 2024</span>
                </div>
                <Button className="w-full bg-amber-600 hover:bg-amber-700 mt-2">
                  Atualizar Configurações de Segurança
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Card className="glass-effect border-white/10">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white">Registros de Atividades</CardTitle>
                  <CardDescription className="text-gray-400">
                    Histórico completo de eventos de segurança
                  </CardDescription>
                </div>
                <Button onClick={exportLogs} className="bg-blue-600 hover:bg-blue-700">
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Buscar por IP, localização, dispositivo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-black/40 border-white/20 text-white"
                  />
                </div>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="bg-black/40 border-white/20 text-white">
                    <SelectValue placeholder="Tipo de Evento" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/95 border-white/10">
                    <SelectItem value="all">Todos os Eventos</SelectItem>
                    <SelectItem value="login">Logins</SelectItem>
                    <SelectItem value="logout">Logouts</SelectItem>
                    <SelectItem value="failed_attempt">Tentativas Falhadas</SelectItem>
                    <SelectItem value="password_change">Alterações de Senha</SelectItem>
                    <SelectItem value="2fa_enabled">Alterações de 2FA</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <p className="text-sm text-gray-400 mb-4">
                Mostrando {filteredLogs.length} de {mockSecurityLogs.length} eventos
              </p>

              <div className="rounded-md border border-white/10 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/10 hover:bg-white/5">
                      <TableHead className="text-gray-400">Horário</TableHead>
                      <TableHead className="text-gray-400">Evento</TableHead>
                      <TableHead className="text-gray-400">Endereço IP</TableHead>
                      <TableHead className="text-gray-400">Localização</TableHead>
                      <TableHead className="text-gray-400">Dispositivo</TableHead>
                      <TableHead className="text-gray-400">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.map((log) => {
                      const DeviceIcon = getDeviceIcon(log.device);
                      return (
                        <TableRow key={log.id} className="border-white/10 hover:bg-white/5">
                          <TableCell className="text-gray-300">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-gray-500" />
                              <div>
                                <div className="text-sm">
                                  {log.timestamp.toLocaleDateString()}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {log.timestamp.toLocaleTimeString()}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-white font-medium">
                            {log.action}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2 text-gray-300">
                              <MapPin className="h-4 w-4 text-gray-500" />
                              <span className="font-mono text-sm">{log.ipAddress}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-400">
                            {log.location}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2 text-gray-400">
                              <DeviceIcon className="h-4 w-4" />
                              <div>
                                <div className="text-sm">{log.device}</div>
                                <div className="text-xs text-gray-500">{log.browser}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                log.status === 'success'
                                  ? 'bg-green-500/20 text-green-500 border-green-500/50'
                                  : log.status === 'failed'
                                  ? 'bg-red-500/20 text-red-500 border-red-500/50'
                                  : 'bg-amber-500/20 text-amber-500 border-amber-500/50'
                              }
                            >
                              {log.status === 'success' ? 'Sucesso' : log.status === 'failed' ? 'Falhou' : 'Aviso'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {filteredLogs.length === 0 && (
                <div className="text-center py-16">
                  <Shield className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-400 mb-2">Nenhum registro encontrado</h3>
                  <p className="text-gray-500">Tente ajustar sua busca ou filtros</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
