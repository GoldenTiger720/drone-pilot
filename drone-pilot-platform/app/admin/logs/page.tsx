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
  Filter,
  Download,
  Eye,
  EyeOff,
  Trash2,
  UserCheck,
  UserX,
  Settings,
  Clock,
  MapPin,
} from 'lucide-react';

interface AdminLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  targetType: 'user' | 'equipment' | 'flight_request';
  targetId: string;
  targetName: string;
  changes: string;
  ipAddress: string;
  timestamp: Date;
  severity: 'info' | 'warning' | 'critical';
}

// Mock admin logs data
const mockLogs: AdminLog[] = [
  {
    id: '1',
    adminId: 'admin1',
    adminName: 'Administrador',
    action: 'Usuário Verificado',
    targetType: 'user',
    targetId: '1',
    targetName: 'João Silva (Piloto)',
    changes: 'Status alterado de "pendente" para "verificado"',
    ipAddress: '192.168.1.100',
    timestamp: new Date('2024-10-03T10:30:00'),
    severity: 'info',
  },
  {
    id: '2',
    adminId: 'admin1',
    adminName: 'Administrador',
    action: 'Equipamento Excluído',
    targetType: 'equipment',
    targetId: 'eq3',
    targetName: 'DJI Phantom 4 (PP-DEF456)',
    changes: 'Equipamento removido permanentemente do registro',
    ipAddress: '192.168.1.100',
    timestamp: new Date('2024-10-03T09:15:00'),
    severity: 'warning',
  },
  {
    id: '3',
    adminId: 'admin1',
    adminName: 'Administrador',
    action: 'Solicitação de Voo Marcada como Concluída',
    targetType: 'flight_request',
    targetId: 'fr1',
    targetName: 'Avaliação de Enchente de Emergência',
    changes: 'Status alterado de "em_progresso" para "concluído"',
    ipAddress: '192.168.1.100',
    timestamp: new Date('2024-10-03T08:45:00'),
    severity: 'info',
  },
  {
    id: '4',
    adminId: 'admin1',
    adminName: 'Administrador',
    action: 'Perfil de Usuário Ocultado',
    targetType: 'user',
    targetId: '4',
    targetName: 'Pedro Santos (Piloto)',
    changes: 'Visibilidade do perfil alterada para "oculto"',
    ipAddress: '192.168.1.101',
    timestamp: new Date('2024-10-02T16:20:00'),
    severity: 'info',
  },
  {
    id: '5',
    adminId: 'admin1',
    adminName: 'Administrador',
    action: 'Status de Equipamento Alterado',
    targetType: 'equipment',
    targetId: 'eq1',
    targetName: 'DJI Mavic 3 Enterprise',
    changes: 'Status alterado de "pendente" para "verificado"',
    ipAddress: '192.168.1.100',
    timestamp: new Date('2024-10-02T14:10:00'),
    severity: 'info',
  },
  {
    id: '6',
    adminId: 'admin2',
    adminName: 'Admin do Sistema',
    action: 'Conta de Usuário Excluída',
    targetType: 'user',
    targetId: '5',
    targetName: 'Conta Suspeita',
    changes: 'Conta de usuário excluída permanentemente devido a violação de política',
    ipAddress: '192.168.1.102',
    timestamp: new Date('2024-10-02T11:30:00'),
    severity: 'critical',
  },
  {
    id: '7',
    adminId: 'admin1',
    adminName: 'Administrador',
    action: 'Perfil de Usuário Restaurado',
    targetType: 'user',
    targetId: '4',
    targetName: 'Pedro Santos (Piloto)',
    changes: 'Visibilidade do perfil alterada de "oculto" para "verificado"',
    ipAddress: '192.168.1.100',
    timestamp: new Date('2024-10-01T15:45:00'),
    severity: 'info',
  },
  {
    id: '8',
    adminId: 'admin1',
    adminName: 'Administrador',
    action: 'Organização de Defesa Civil Verificada',
    targetType: 'user',
    targetId: '3',
    targetName: 'Defesa Civil de Campinas',
    changes: 'Status da organização alterado para "verificado"',
    ipAddress: '192.168.1.100',
    timestamp: new Date('2024-10-01T10:00:00'),
    severity: 'info',
  },
];

export default function AdminLogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [targetTypeFilter, setTargetTypeFilter] = useState('all');

  const filteredLogs = mockLogs.filter((log) => {
    const matchesSearch =
      log.adminName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.targetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.ipAddress.includes(searchTerm);

    const matchesAction = actionFilter === 'all' || log.action.toLowerCase().includes(actionFilter.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || log.severity === severityFilter;
    const matchesTargetType = targetTypeFilter === 'all' || log.targetType === targetTypeFilter;

    return matchesSearch && matchesAction && matchesSeverity && matchesTargetType;
  });

  const getActionIcon = (action: string) => {
    if (action.includes('Verified')) return UserCheck;
    if (action.includes('Hidden')) return EyeOff;
    if (action.includes('Restored')) return Eye;
    if (action.includes('Deleted')) return Trash2;
    return Settings;
  };

  const exportLogs = () => {
    const csv = [
      ['Data/Hora', 'Admin', 'Ação', 'Alvo', 'Alterações', 'Endereço IP', 'Gravidade'].join(','),
      ...filteredLogs.map(log =>
        [
          log.timestamp.toLocaleString(),
          log.adminName,
          log.action,
          log.targetName,
          `"${log.changes}"`,
          log.ipAddress,
          log.severity
        ].join(',')
      )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admin-logs-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1920&q=80')`,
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
                Segurança & Auditoria
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Registros de Atividades Administrativas
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Trilha de auditoria completa de todas as ações administrativas com rastreamento de IP e timestamps
              para monitoramento de segurança e conformidade.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500 mb-1">{mockLogs.length}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Total de Ações</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-1">
                {mockLogs.filter(l => l.severity === 'info').length}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Info</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-500 mb-1">
                {mockLogs.filter(l => l.severity === 'warning').length}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Avisos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-500 mb-1">
                {mockLogs.filter(l => l.severity === 'critical').length}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Crítico</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Card className="glass-effect border-white/10">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-white">Filtros de Registro de Atividades</CardTitle>
                  <CardDescription className="text-gray-400">
                    Pesquise e filtre ações administrativas
                  </CardDescription>
                </div>
                <Button
                  onClick={exportLogs}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Exportar CSV
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    placeholder="Pesquisar registros..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-black/40 border-white/20 text-white"
                  />
                </div>

                <Select value={actionFilter} onValueChange={setActionFilter}>
                  <SelectTrigger className="bg-black/40 border-white/20 text-white">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Tipo de Ação" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/95 border-white/10">
                    <SelectItem value="all">Todas as Ações</SelectItem>
                    <SelectItem value="verified">Verificações</SelectItem>
                    <SelectItem value="deleted">Exclusões</SelectItem>
                    <SelectItem value="hidden">Oculto/Restaurado</SelectItem>
                    <SelectItem value="status">Mudanças de Status</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={targetTypeFilter} onValueChange={setTargetTypeFilter}>
                  <SelectTrigger className="bg-black/40 border-white/20 text-white">
                    <SelectValue placeholder="Tipo de Alvo" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/95 border-white/10">
                    <SelectItem value="all">Todos os Tipos</SelectItem>
                    <SelectItem value="user">Usuários</SelectItem>
                    <SelectItem value="equipment">Equipamentos</SelectItem>
                    <SelectItem value="flight_request">Solicitações de Voo</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={severityFilter} onValueChange={setSeverityFilter}>
                  <SelectTrigger className="bg-black/40 border-white/20 text-white">
                    <SelectValue placeholder="Gravidade" />
                  </SelectTrigger>
                  <SelectContent className="bg-black/95 border-white/10">
                    <SelectItem value="all">Todas as Gravidades</SelectItem>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="warning">Aviso</SelectItem>
                    <SelectItem value="critical">Crítico</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="mt-4 text-sm text-gray-400">
                Mostrando {filteredLogs.length} de {mockLogs.length} entradas de registro
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Logs Table */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Card className="glass-effect border-white/10">
            <CardHeader>
              <CardTitle className="text-white">Atividade Recente</CardTitle>
              <CardDescription className="text-gray-400">
                Trilha de auditoria completa de ações administrativas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-white/10 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/10 hover:bg-white/5">
                      <TableHead className="text-gray-400">Data/Hora</TableHead>
                      <TableHead className="text-gray-400">Administrador</TableHead>
                      <TableHead className="text-gray-400">Ação</TableHead>
                      <TableHead className="text-gray-400">Alvo</TableHead>
                      <TableHead className="text-gray-400">Alterações</TableHead>
                      <TableHead className="text-gray-400">Endereço IP</TableHead>
                      <TableHead className="text-gray-400">Gravidade</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.map((log) => {
                      const ActionIcon = getActionIcon(log.action);
                      return (
                        <TableRow key={log.id} className="border-white/10 hover:bg-white/5">
                          <TableCell className="text-gray-300">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4 text-gray-500" />
                              <div>
                                <div className="font-medium">
                                  {log.timestamp.toLocaleDateString()}
                                </div>
                                <div className="text-xs text-gray-500">
                                  {log.timestamp.toLocaleTimeString()}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-300">{log.adminName}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <ActionIcon className="h-4 w-4 text-amber-500" />
                              <span className="text-white font-medium">{log.action}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="text-white font-medium">{log.targetName}</div>
                              <div className="text-xs text-gray-500 capitalize">
                                {log.targetType.replace('_', ' ')}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-gray-400 max-w-xs">
                            <div className="truncate">{log.changes}</div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2 text-gray-300">
                              <MapPin className="h-4 w-4 text-gray-500" />
                              <span className="font-mono text-sm">{log.ipAddress}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                log.severity === 'critical'
                                  ? 'bg-red-500/20 text-red-500 border-red-500/50'
                                  : log.severity === 'warning'
                                  ? 'bg-amber-500/20 text-amber-500 border-amber-500/50'
                                  : 'bg-blue-500/20 text-blue-500 border-blue-500/50'
                              }
                            >
                              {log.severity}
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
