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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Radio,
  Search,
  Filter,
  CheckCircle,
  Calendar,
  User,
  Wrench,
  Shield,
  Camera,
  Zap,
} from 'lucide-react';
import { mockEquipment, mockDronePilots } from '@/lib/data/mock-data';
import { Equipment } from '@/types';

export default function EquipmentPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  const filteredEquipment = mockEquipment.filter((eq) => {
    const matchesSearch = eq.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || eq.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || eq.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const types = Array.from(new Set(mockEquipment.map(eq => eq.type)));

  const getOwnerName = (ownerId: string) => {
    const owner = mockDronePilots.find(p => p.id === ownerId);
    return owner?.name || 'Desconhecido';
  };

  const getIconForCapability = (capability: string) => {
    if (capability.includes('Camera') || capability.includes('Video')) return Camera;
    if (capability.includes('Thermal')) return Zap;
    return Shield;
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative py-24 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/50 backdrop-blur-sm mb-6">
              <Radio className="h-5 w-5 text-blue-500" />
              <span className="text-sm font-semibold text-blue-500 uppercase tracking-wider">
                Frota de Drones
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Registro de Equipamentos
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Navegue pelo nosso inventário completo de drones e equipamentos verificados prontos para
              implantação em operações de resposta a emergências.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-500 mb-1">{mockEquipment.length}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Total de Drones</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-1">
                {mockEquipment.filter(eq => eq.status === 'verified').length}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Verificados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-500 mb-1">{types.length}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Categorias</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-500 mb-1">
                {Array.from(new Set(mockEquipment.flatMap(eq => eq.capabilities))).length}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Capacidades</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Buscar por fabricante, modelo ou tipo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-black/40 border-white/20 text-white placeholder:text-gray-500"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full md:w-[200px] bg-black/40 border-white/20 text-white">
                <Radio className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent className="bg-black/95 border-white/10">
                <SelectItem value="all">Todos os Tipos</SelectItem>
                {types.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px] bg-black/40 border-white/20 text-white">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-black/95 border-white/10">
                <SelectItem value="all">Todos os Status</SelectItem>
                <SelectItem value="verified">Verificado</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="mt-4 text-sm text-gray-400">
            Mostrando {filteredEquipment.length} de {mockEquipment.length} equipamentos
          </div>
        </div>
      </section>

      {/* Equipment Grid */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEquipment.map((equipment) => {
              return (
                <Card
                  key={equipment.id}
                  className="glass-effect border-white/10 hover:border-blue-500/50 transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedEquipment(equipment)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                        <Radio className="h-6 w-6 text-blue-500" />
                      </div>
                      <Badge
                        className={
                          equipment.status === 'verified'
                            ? 'bg-green-500/20 text-green-500 border-green-500/50'
                            : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
                        }
                      >
                        {equipment.status === 'verified' && <CheckCircle className="h-3 w-3 mr-1" />}
                        {equipment.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-xl">
                      {equipment.manufacturer}
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      <div className="space-y-1">
                        <div className="font-semibold text-lg text-gray-300">{equipment.model}</div>
                        <div className="text-sm">{equipment.type}</div>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {equipment.registrationNumber && (
                      <div className="p-3 rounded-lg bg-black/20 border border-white/10">
                        <div className="text-xs text-gray-400 mb-1">Registro</div>
                        <div className="font-mono text-sm text-amber-500">
                          {equipment.registrationNumber}
                        </div>
                      </div>
                    )}

                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Capacidades
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {equipment.capabilities.map((cap) => {
                          const Icon = getIconForCapability(cap);
                          return (
                            <Badge
                              key={cap}
                              variant="outline"
                              className="text-xs bg-purple-500/10 text-purple-400 border-purple-500/30"
                            >
                              <Icon className="h-3 w-3 mr-1" />
                              {cap}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Proprietário
                      </h4>
                      <div className="flex items-center gap-2 text-gray-300">
                        <User className="h-4 w-4" />
                        {getOwnerName(equipment.ownerId)}
                      </div>
                    </div>

                    {equipment.lastMaintenance && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                          Última Manutenção
                        </h4>
                        <div className="flex items-center gap-2 text-gray-300">
                          <Wrench className="h-4 w-4" />
                          {new Date(equipment.lastMaintenance).toLocaleDateString()}
                        </div>
                      </div>
                    )}

                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedEquipment(equipment);
                      }}
                    >
                      Ver Detalhes
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredEquipment.length === 0 && (
            <div className="text-center py-16">
              <Radio className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">Nenhum equipamento encontrado</h3>
              <p className="text-gray-500">Tente ajustar sua busca ou filtros</p>
            </div>
          )}
        </div>
      </section>

      {/* Equipment Detail Modal */}
      <Dialog open={!!selectedEquipment} onOpenChange={() => setSelectedEquipment(null)}>
        <DialogContent className="bg-black/95 border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedEquipment && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-16 w-16 rounded-lg bg-blue-500/20 flex items-center justify-center ring-2 ring-blue-500/50">
                    <Radio className="h-8 w-8 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <DialogTitle className="text-2xl mb-2">
                      {selectedEquipment.manufacturer} {selectedEquipment.model}
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      <div className="flex flex-wrap gap-3">
                        <Badge
                          className={
                            selectedEquipment.status === 'verified'
                              ? 'bg-green-500/20 text-green-500 border-green-500/50'
                              : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
                          }
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {selectedEquipment.status}
                        </Badge>
                        <span className="text-gray-300">{selectedEquipment.type}</span>
                      </div>
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      Número de Registro
                    </h4>
                    <div className="font-mono text-lg text-amber-500 p-3 rounded-lg bg-black/20 border border-white/10">
                      {selectedEquipment.registrationNumber || 'N/D'}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Proprietário
                    </h4>
                    <p className="text-gray-300 p-3 rounded-lg bg-black/20 border border-white/10">
                      {getOwnerName(selectedEquipment.ownerId)}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Registrado em
                    </h4>
                    <p className="text-gray-300 p-3 rounded-lg bg-black/20 border border-white/10">
                      {new Date(selectedEquipment.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Wrench className="h-4 w-4" />
                      Última Manutenção
                    </h4>
                    <p className="text-gray-300 p-3 rounded-lg bg-black/20 border border-white/10">
                      {selectedEquipment.lastMaintenance
                        ? new Date(selectedEquipment.lastMaintenance).toLocaleDateString()
                        : 'Não registrado'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Especificações Técnicas
                  </h4>
                  <div className="p-4 rounded-lg border border-white/10 bg-black/20 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Tipo:</span>
                      <span className="text-white font-semibold">{selectedEquipment.type}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Fabricante:</span>
                      <span className="text-white font-semibold">{selectedEquipment.manufacturer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Modelo:</span>
                      <span className="text-white font-semibold">{selectedEquipment.model}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Capacidades & Recursos
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {selectedEquipment.capabilities.map((cap) => {
                      const Icon = getIconForCapability(cap);
                      return (
                        <div
                          key={cap}
                          className="flex items-center gap-3 p-3 rounded-lg border border-white/10 bg-black/20"
                        >
                          <Icon className="h-5 w-5 text-purple-400" />
                          <span className="text-gray-300">{cap}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Status de Implantação
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg border border-white/10 bg-black/20 text-center">
                      <div className="text-3xl font-bold text-green-500">✓</div>
                      <div className="text-xs text-gray-400 mt-1">Pronto</div>
                    </div>
                    <div className="p-4 rounded-lg border border-white/10 bg-black/20 text-center">
                      <div className="text-3xl font-bold text-blue-500">0</div>
                      <div className="text-xs text-gray-400 mt-1">Missões</div>
                    </div>
                    <div className="p-4 rounded-lg border border-white/10 bg-black/20 text-center">
                      <div className="text-3xl font-bold text-amber-500">100%</div>
                      <div className="text-xs text-gray-400 mt-1">Disponibilidade</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                    Solicitar Implantação
                  </Button>
                  <Button variant="outline" className="flex-1 border-white/30 text-white hover:bg-white/10">
                    Ver Histórico
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
