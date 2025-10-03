'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Users,
  Plane,
  Shield,
  Radio,
  CheckCircle,
  Clock,
  AlertTriangle,
  MoreVertical,
  Eye,
  EyeOff,
  Trash2,
  Activity,
  TrendingUp,
} from 'lucide-react';
import { mockDronePilots, mockCivilDefense, mockFlightRequests, mockEquipment } from '@/lib/data/mock-data';

export default function DashboardPage() {
  const stats = {
    totalPilots: 350,
    totalCivilDefense: 45,
    activeMissions: 12,
    completedMissions: 1250,
    pendingRequests: 8,
    verifiedEquipment: 425,
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto space-y-8">
        {/* Page Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white">Painel do Administrador</h1>
          <p className="text-gray-400">Gerenciar usuários, equipamentos e solicitações de voo</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="glass-effect border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">
                Total de Pilotos
              </CardTitle>
              <Plane className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.totalPilots}</div>
              <p className="text-xs text-green-500 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +12% em relação ao mês passado
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">
                Unidades de Defesa Civil
              </CardTitle>
              <Shield className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.totalCivilDefense}</div>
              <p className="text-xs text-green-500 flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                +8% em relação ao mês passado
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">
                Missões Ativas
              </CardTitle>
              <Radio className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.activeMissions}</div>
              <p className="text-xs text-gray-500 mt-1">
                {stats.pendingRequests} solicitações pendentes
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">
                Missões Concluídas
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.completedMissions}</div>
              <p className="text-xs text-gray-500 mt-1">
                Total histórico
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">
                Solicitações Pendentes
              </CardTitle>
              <Clock className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.pendingRequests}</div>
              <p className="text-xs text-orange-500 flex items-center mt-1">
                <AlertTriangle className="h-3 w-3 mr-1" />
                Aguardando atribuição
              </p>
            </CardContent>
          </Card>

          <Card className="glass-effect border-white/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">
                Equipamentos Verificados
              </CardTitle>
              <Activity className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{stats.verifiedEquipment}</div>
              <p className="text-xs text-gray-500 mt-1">
                Prontos para implantação
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Management Tabs */}
        <Card className="glass-effect border-white/10">
          <CardHeader>
            <CardTitle className="text-white">Gerenciamento de Usuários e Recursos</CardTitle>
            <CardDescription className="text-gray-400">
              Gerenciar pilotos, unidades de defesa civil, equipamentos e solicitações de voo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="pilots" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-black/40">
                <TabsTrigger value="pilots" className="data-[state=active]:bg-amber-600">
                  Pilotos de Drone
                </TabsTrigger>
                <TabsTrigger value="civil-defense" className="data-[state=active]:bg-blue-600">
                  Defesa Civil
                </TabsTrigger>
                <TabsTrigger value="equipment" className="data-[state=active]:bg-green-600">
                  Equipamentos
                </TabsTrigger>
                <TabsTrigger value="requests" className="data-[state=active]:bg-purple-600">
                  Solicitações de Voo
                </TabsTrigger>
              </TabsList>

              {/* Drone Pilots Tab */}
              <TabsContent value="pilots" className="space-y-4">
                <div className="rounded-md border border-white/10">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/10 hover:bg-white/5">
                        <TableHead className="text-gray-400">Nome</TableHead>
                        <TableHead className="text-gray-400">E-mail</TableHead>
                        <TableHead className="text-gray-400">Localização</TableHead>
                        <TableHead className="text-gray-400">Status</TableHead>
                        <TableHead className="text-gray-400">Missões</TableHead>
                        <TableHead className="text-gray-400 text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockDronePilots.map((pilot) => (
                        <TableRow key={pilot.id} className="border-white/10 hover:bg-white/5">
                          <TableCell className="font-medium text-white">{pilot.name}</TableCell>
                          <TableCell className="text-gray-400">{pilot.email}</TableCell>
                          <TableCell className="text-gray-400">{pilot.city}, {pilot.state}</TableCell>
                          <TableCell>
                            <Badge
                              variant={pilot.status === 'verified' ? 'default' : 'secondary'}
                              className={
                                pilot.status === 'verified'
                                  ? 'bg-green-500/20 text-green-500 border-green-500/50'
                                  : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
                              }
                            >
                              {pilot.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-400">
                            {pilot.completedRequests.length}
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-black/95 border-white/10">
                                <DropdownMenuLabel className="text-gray-400">Ações</DropdownMenuLabel>
                                <DropdownMenuSeparator className="bg-white/10" />
                                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10">
                                  <Eye className="mr-2 h-4 w-4" />
                                  Ver Detalhes
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10">
                                  <EyeOff className="mr-2 h-4 w-4" />
                                  Ocultar Perfil
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-400 hover:text-red-300 hover:bg-white/10">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Excluir
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              {/* Civil Defense Tab */}
              <TabsContent value="civil-defense" className="space-y-4">
                <div className="rounded-md border border-white/10">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/10 hover:bg-white/5">
                        <TableHead className="text-gray-400">Nome</TableHead>
                        <TableHead className="text-gray-400">Organização</TableHead>
                        <TableHead className="text-gray-400">Localização</TableHead>
                        <TableHead className="text-gray-400">Status</TableHead>
                        <TableHead className="text-gray-400">Solicitações</TableHead>
                        <TableHead className="text-gray-400 text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockCivilDefense.map((cd) => (
                        <TableRow key={cd.id} className="border-white/10 hover:bg-white/5">
                          <TableCell className="font-medium text-white">{cd.name}</TableCell>
                          <TableCell className="text-gray-400">{cd.organization}</TableCell>
                          <TableCell className="text-gray-400">{cd.city}, {cd.state}</TableCell>
                          <TableCell>
                            <Badge className="bg-green-500/20 text-green-500 border-green-500/50">
                              {cd.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-400">
                            {cd.requestedFlights.length}
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-black/95 border-white/10">
                                <DropdownMenuLabel className="text-gray-400">Ações</DropdownMenuLabel>
                                <DropdownMenuSeparator className="bg-white/10" />
                                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10">
                                  <Eye className="mr-2 h-4 w-4" />
                                  Ver Detalhes
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10">
                                  <EyeOff className="mr-2 h-4 w-4" />
                                  Ocultar Perfil
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-400 hover:text-red-300 hover:bg-white/10">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Excluir
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              {/* Equipment Tab */}
              <TabsContent value="equipment" className="space-y-4">
                <div className="rounded-md border border-white/10">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/10 hover:bg-white/5">
                        <TableHead className="text-gray-400">Tipo</TableHead>
                        <TableHead className="text-gray-400">Modelo</TableHead>
                        <TableHead className="text-gray-400">Registro</TableHead>
                        <TableHead className="text-gray-400">Capacidades</TableHead>
                        <TableHead className="text-gray-400">Status</TableHead>
                        <TableHead className="text-gray-400 text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockEquipment.map((eq) => (
                        <TableRow key={eq.id} className="border-white/10 hover:bg-white/5">
                          <TableCell className="font-medium text-white">{eq.type}</TableCell>
                          <TableCell className="text-gray-400">{eq.manufacturer} {eq.model}</TableCell>
                          <TableCell className="text-gray-400">{eq.registrationNumber || 'N/A'}</TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {eq.capabilities.slice(0, 2).map((cap) => (
                                <Badge
                                  key={cap}
                                  variant="outline"
                                  className="text-xs bg-blue-500/10 text-blue-400 border-blue-500/30"
                                >
                                  {cap}
                                </Badge>
                              ))}
                              {eq.capabilities.length > 2 && (
                                <Badge variant="outline" className="text-xs bg-gray-500/10 text-gray-400 border-gray-500/30">
                                  +{eq.capabilities.length - 2}
                                </Badge>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-green-500/20 text-green-500 border-green-500/50">
                              {eq.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-black/95 border-white/10">
                                <DropdownMenuLabel className="text-gray-400">Ações</DropdownMenuLabel>
                                <DropdownMenuSeparator className="bg-white/10" />
                                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10">
                                  <Eye className="mr-2 h-4 w-4" />
                                  Ver Detalhes
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10">
                                  <EyeOff className="mr-2 h-4 w-4" />
                                  Ocultar
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-400 hover:text-red-300 hover:bg-white/10">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Excluir
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              {/* Flight Requests Tab */}
              <TabsContent value="requests" className="space-y-4">
                <div className="rounded-md border border-white/10">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/10 hover:bg-white/5">
                        <TableHead className="text-gray-400">Título</TableHead>
                        <TableHead className="text-gray-400">Solicitante</TableHead>
                        <TableHead className="text-gray-400">Localização</TableHead>
                        <TableHead className="text-gray-400">Urgência</TableHead>
                        <TableHead className="text-gray-400">Status</TableHead>
                        <TableHead className="text-gray-400 text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockFlightRequests.map((request) => (
                        <TableRow key={request.id} className="border-white/10 hover:bg-white/5">
                          <TableCell className="font-medium text-white">{request.title}</TableCell>
                          <TableCell className="text-gray-400">{request.requester.name}</TableCell>
                          <TableCell className="text-gray-400">
                            {request.location.city}, {request.location.state}
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                request.urgency === 'critical'
                                  ? 'bg-red-500/20 text-red-500 border-red-500/50'
                                  : request.urgency === 'high'
                                  ? 'bg-orange-500/20 text-orange-500 border-orange-500/50'
                                  : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
                              }
                            >
                              {request.urgency}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                request.status === 'completed'
                                  ? 'bg-green-500/20 text-green-500 border-green-500/50'
                                  : request.status === 'in_progress'
                                  ? 'bg-blue-500/20 text-blue-500 border-blue-500/50'
                                  : 'bg-gray-500/20 text-gray-500 border-gray-500/50'
                              }
                            >
                              {request.status.replace('_', ' ')}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-black/95 border-white/10">
                                <DropdownMenuLabel className="text-gray-400">Ações</DropdownMenuLabel>
                                <DropdownMenuSeparator className="bg-white/10" />
                                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10">
                                  <Eye className="mr-2 h-4 w-4" />
                                  Ver Detalhes
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-white/10">
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  Marcar como Concluída
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-red-400 hover:text-red-300 hover:bg-white/10">
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Excluir
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
