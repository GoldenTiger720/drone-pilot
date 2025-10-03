'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertTriangle,
  MapPin,
  Calendar,
  User,
  MessageSquare,
  Send,
  Star,
  CheckCircle,
} from 'lucide-react';
import { mockFlightRequests } from '@/lib/data/mock-data';

export default function FlightRequestsPage() {
  const [selectedRequest, setSelectedRequest] = useState(mockFlightRequests[0]);
  const [chatMessage, setChatMessage] = useState('');
  const [showEvaluation, setShowEvaluation] = useState(false);
  const [rating, setRating] = useState(0);

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      console.log('Sending message:', chatMessage);
      setChatMessage('');
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto space-y-8">
        {/* Page Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white">Solicitações de Voo</h1>
          <p className="text-gray-400">Gerencie e coordene missões de resposta a emergências</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Requests List */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Solicitações Ativas</CardTitle>
                <CardDescription className="text-gray-400">
                  {mockFlightRequests.length} solicitações no total
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockFlightRequests.map((request) => (
                  <div
                    key={request.id}
                    onClick={() => setSelectedRequest(request)}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedRequest.id === request.id
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-white/10 bg-black/20 hover:border-white/30'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <h3 className="font-semibold text-white text-sm">{request.title}</h3>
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
                      </div>
                      <div className="flex items-center text-xs text-gray-400">
                        <MapPin className="h-3 w-3 mr-1" />
                        {request.location.city}, {request.location.state}
                      </div>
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
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Request Details & Chat */}
          <div className="lg:col-span-2 space-y-6">
            {/* Request Details */}
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-2xl text-white">{selectedRequest.title}</CardTitle>
                    <CardDescription className="text-gray-400 flex items-center gap-4">
                      <span className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        {selectedRequest.requester.name}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {selectedRequest.scheduledDate?.toLocaleDateString() || 'Não agendado'}
                      </span>
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge
                      className={
                        selectedRequest.urgency === 'critical'
                          ? 'bg-red-500/20 text-red-500 border-red-500/50'
                          : selectedRequest.urgency === 'high'
                          ? 'bg-orange-500/20 text-orange-500 border-orange-500/50'
                          : 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50'
                      }
                    >
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      {selectedRequest.urgency}
                    </Badge>
                    <Badge
                      className={
                        selectedRequest.status === 'completed'
                          ? 'bg-green-500/20 text-green-500 border-green-500/50'
                          : selectedRequest.status === 'in_progress'
                          ? 'bg-blue-500/20 text-blue-500 border-blue-500/50'
                          : 'bg-gray-500/20 text-gray-500 border-gray-500/50'
                      }
                    >
                      {selectedRequest.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-white text-sm uppercase tracking-wider">
                      Descrição
                    </h4>
                    <p className="text-gray-400">{selectedRequest.description}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-white text-sm uppercase tracking-wider">
                      Localização
                    </h4>
                    <p className="text-gray-400">
                      {selectedRequest.location.address && (
                        <>{selectedRequest.location.address}<br /></>
                      )}
                      {selectedRequest.location.city}, {selectedRequest.location.state}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-white text-sm uppercase tracking-wider">
                      Tipo de Solicitação
                    </h4>
                    <p className="text-gray-400">{selectedRequest.requestType}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-white text-sm uppercase tracking-wider">
                      Capacidades Necessárias
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedRequest.requiredCapabilities.map((cap) => (
                        <Badge key={cap} variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/30">
                          {cap}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {selectedRequest.pilot && (
                  <div className="p-4 rounded-lg border border-green-500/30 bg-green-500/5">
                    <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-2">
                      Piloto Designado
                    </h4>
                    <p className="text-gray-400">
                      {selectedRequest.pilot.name} - {selectedRequest.pilot.email}
                    </p>
                  </div>
                )}

                {selectedRequest.observations && (
                  <div className="p-4 rounded-lg border border-amber-500/30 bg-amber-500/5">
                    <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-2">
                      <AlertTriangle className="h-4 w-4 inline mr-2" />
                      Observações Especiais
                    </h4>
                    <p className="text-gray-400">{selectedRequest.observations}</p>
                  </div>
                )}

                <div className="flex gap-3">
                  {selectedRequest.status === 'in_progress' && (
                    <Dialog open={showEvaluation} onOpenChange={setShowEvaluation}>
                      <DialogTrigger asChild>
                        <Button className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Concluir Missão
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="bg-black/95 border-white/10 text-white">
                        <DialogHeader>
                          <DialogTitle>Avaliação da Missão</DialogTitle>
                          <DialogDescription className="text-gray-400">
                            Por favor, avalie esta missão e forneça seu feedback
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Avaliação Geral</label>
                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  onClick={() => setRating(star)}
                                  className="transition-colors"
                                >
                                  <Star
                                    className={`h-8 w-8 ${
                                      star <= rating
                                        ? 'fill-amber-500 text-amber-500'
                                        : 'text-gray-600'
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Comentários</label>
                            <Textarea
                              placeholder="Compartilhe sua experiência e observações..."
                              className="bg-black/40 border-white/20 text-white min-h-[100px]"
                            />
                          </div>
                          <Button
                            className="w-full bg-amber-600 hover:bg-amber-700"
                            onClick={() => setShowEvaluation(false)}
                          >
                            Enviar Avaliação
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    Ver Relatório Completo
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Chat Section */}
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Chat da Missão
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Comunique-se com os membros da equipe em tempo real
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Messages */}
                  <div className="space-y-3 max-h-[400px] overflow-y-auto">
                    {selectedRequest.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.senderRole === 'drone_pilot' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[70%] p-3 rounded-lg ${
                            message.senderRole === 'drone_pilot'
                              ? 'bg-amber-600/20 border border-amber-500/30'
                              : 'bg-blue-600/20 border border-blue-500/30'
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold text-white">
                              {message.senderName}
                            </span>
                            <span className="text-xs text-gray-500">
                              {message.timestamp.toLocaleTimeString()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-300">{message.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Digite sua mensagem..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="bg-black/40 border-white/20 text-white flex-1"
                    />
                    <Button
                      onClick={handleSendMessage}
                      className="bg-amber-600 hover:bg-amber-700"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
