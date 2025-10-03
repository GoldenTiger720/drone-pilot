'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
  Plane,
  Search,
  MapPin,
  Award,
  CheckCircle,
  Mail,
  Phone,
  Calendar,
  Filter,
} from 'lucide-react';
import { mockDronePilots, mockEquipment } from '@/lib/data/mock-data';
import { DronePilot } from '@/types';

export default function PilotsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stateFilter, setStateFilter] = useState('all');
  const [selectedPilot, setSelectedPilot] = useState<DronePilot | null>(null);

  const filteredPilots = mockDronePilots.filter((pilot) => {
    const matchesSearch = pilot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pilot.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pilot.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || pilot.status === statusFilter;
    const matchesState = stateFilter === 'all' || pilot.state === stateFilter;
    return matchesSearch && matchesStatus && matchesState;
  });

  const states = Array.from(new Set(mockDronePilots.map(p => p.state)));

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative py-24 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/50 backdrop-blur-sm mb-6">
              <Plane className="h-5 w-5 text-amber-500" />
              <span className="text-sm font-semibold text-amber-500 uppercase tracking-wider">
                Operadores Certificados
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Pilotos Voluntários de Drone
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Conheça nossa rede de operadores de drones certificados prontos para responder a situações de emergência
              e apoiar operações de defesa civil em todo o país.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Buscar por nome, email ou localização..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-black/40 border-white/20 text-white placeholder:text-gray-500"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px] bg-black/40 border-white/20 text-white">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-black/95 border-white/10">
                <SelectItem value="all">Todos os Status</SelectItem>
                <SelectItem value="verified">Verificado</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="not_verified">Não Verificado</SelectItem>
              </SelectContent>
            </Select>
            <Select value={stateFilter} onValueChange={setStateFilter}>
              <SelectTrigger className="w-full md:w-[200px] bg-black/40 border-white/20 text-white">
                <MapPin className="h-4 w-4 mr-2" />
                <SelectValue placeholder="State" />
              </SelectTrigger>
              <SelectContent className="bg-black/95 border-white/10">
                <SelectItem value="all">Todos os Estados</SelectItem>
                {states.map((state) => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="mt-4 text-sm text-gray-400">
            Mostrando {filteredPilots.length} de {mockDronePilots.length} pilotos
          </div>
        </div>
      </section>

      {/* Pilots Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPilots.map((pilot) => {
              const pilotEquipment = mockEquipment.filter(eq => eq.ownerId === pilot.id);

              return (
                <Card
                  key={pilot.id}
                  className="glass-effect border-white/10 hover:border-amber-500/50 transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedPilot(pilot)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <Avatar className="h-16 w-16 ring-2 ring-amber-500/50">
                        <AvatarImage src={pilot.avatar} alt={pilot.name} />
                        <AvatarFallback className="bg-gradient-to-br from-amber-500 to-orange-600 text-white font-bold text-lg">
                          {pilot.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <Badge
                        className={
                          pilot.status === 'verified'
                            ? 'bg-green-500/20 text-green-500 border-green-500/50'
                            : pilot.status === 'pending'
                            ? 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
                            : 'bg-gray-500/20 text-gray-500 border-gray-500/50'
                        }
                      >
                        {pilot.status === 'verified' && <CheckCircle className="h-3 w-3 mr-1" />}
                        {pilot.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-white text-xl">{pilot.name}</CardTitle>
                    <CardDescription className="text-gray-400 space-y-2">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {pilot.city}, {pilot.state}
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4" />
                        {pilot.experience} de experiência
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Certificações
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {pilot.certifications.map((cert) => (
                          <Badge
                            key={cert}
                            variant="outline"
                            className="text-xs bg-blue-500/10 text-blue-400 border-blue-500/30"
                          >
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Equipamento
                      </h4>
                      <div className="text-sm text-gray-300">
                        {pilotEquipment.length} drone{pilotEquipment.length !== 1 ? 's' : ''} registrado{pilotEquipment.length !== 1 ? 's' : ''}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Missões
                      </h4>
                      <div className="text-2xl font-bold text-amber-500">
                        {pilot.completedRequests.length}
                      </div>
                      <div className="text-xs text-gray-400">Concluídas</div>
                    </div>

                    <Button
                      className="w-full bg-amber-600 hover:bg-amber-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPilot(pilot);
                      }}
                    >
                      Ver Perfil Completo
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredPilots.length === 0 && (
            <div className="text-center py-16">
              <Plane className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">Nenhum piloto encontrado</h3>
              <p className="text-gray-500">Tente ajustar sua busca ou filtros</p>
            </div>
          )}
        </div>
      </section>

      {/* Pilot Detail Modal */}
      <Dialog open={!!selectedPilot} onOpenChange={() => setSelectedPilot(null)}>
        <DialogContent className="bg-black/95 border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedPilot && (
            <>
              <DialogHeader>
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="h-20 w-20 ring-2 ring-amber-500/50">
                    <AvatarImage src={selectedPilot.avatar} alt={selectedPilot.name} />
                    <AvatarFallback className="bg-gradient-to-br from-amber-500 to-orange-600 text-white font-bold text-2xl">
                      {selectedPilot.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <DialogTitle className="text-2xl mb-2">{selectedPilot.name}</DialogTitle>
                    <DialogDescription className="text-gray-400">
                      <div className="flex flex-wrap gap-3">
                        <Badge
                          className={
                            selectedPilot.status === 'verified'
                              ? 'bg-green-500/20 text-green-500 border-green-500/50'
                              : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
                          }
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {selectedPilot.status}
                        </Badge>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {selectedPilot.city}, {selectedPilot.state}
                        </span>
                      </div>
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email
                    </h4>
                    <p className="text-gray-300">{selectedPilot.email}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Phone
                    </h4>
                    <p className="text-gray-300">{selectedPilot.phone}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Award className="h-4 w-4" />
                      Experiência
                    </h4>
                    <p className="text-gray-300">{selectedPilot.experience}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Membro Desde
                    </h4>
                    <p className="text-gray-300">
                      {new Date(selectedPilot.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Certificações
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPilot.certifications.map((cert) => (
                      <Badge
                        key={cert}
                        variant="outline"
                        className="bg-blue-500/10 text-blue-400 border-blue-500/30"
                      >
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Disponibilidade
                  </h4>
                  <div className="p-4 rounded-lg border border-white/10 bg-black/20">
                    <p className="text-gray-300 mb-1">
                      <span className="font-semibold">Localização:</span> {selectedPilot.availability.city}, {selectedPilot.availability.state}
                    </p>
                    {selectedPilot.availability.observations && (
                      <p className="text-gray-400 text-sm">
                        {selectedPilot.availability.observations}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Equipamento
                  </h4>
                  {mockEquipment.filter(eq => eq.ownerId === selectedPilot.id).map((eq) => (
                    <div key={eq.id} className="p-4 rounded-lg border border-white/10 bg-black/20">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-white">{eq.manufacturer} {eq.model}</p>
                          <p className="text-sm text-gray-400">{eq.type}</p>
                        </div>
                        <Badge className="bg-green-500/20 text-green-500 border-green-500/50">
                          {eq.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {eq.capabilities.map((cap) => (
                          <Badge
                            key={cap}
                            variant="outline"
                            className="text-xs bg-purple-500/10 text-purple-400 border-purple-500/30"
                          >
                            {cap}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Estatísticas de Missões
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg border border-white/10 bg-black/20 text-center">
                      <div className="text-3xl font-bold text-amber-500">
                        {selectedPilot.completedRequests.length}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">Concluídas</div>
                    </div>
                    <div className="p-4 rounded-lg border border-white/10 bg-black/20 text-center">
                      <div className="text-3xl font-bold text-green-500">0</div>
                      <div className="text-xs text-gray-400 mt-1">Em Andamento</div>
                    </div>
                    <div className="p-4 rounded-lg border border-white/10 bg-black/20 text-center">
                      <div className="text-3xl font-bold text-blue-500">5.0</div>
                      <div className="text-xs text-gray-400 mt-1">Avaliação Média</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1 bg-amber-600 hover:bg-amber-700">
                    <Mail className="h-4 w-4 mr-2" />
                    Entrar em Contato
                  </Button>
                  <Button variant="outline" className="flex-1 border-white/30 text-white hover:bg-white/10">
                    Ver Missões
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
