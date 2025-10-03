'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Shield,
  Key,
  Bell,
  Eye,
  EyeOff,
  Save,
  Upload,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

export default function ProfileSettingsPage() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState('/avatars/user.jpg');

  // Mock user data
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@admin.gov',
    phone: '+55 11 98765-4321',
    role: 'Administrator',
    state: 'São Paulo',
    city: 'São Paulo',
    address: 'Av. Paulista, 1000',
    bio: 'System Administrator with 5 years of experience in emergency response coordination.',
  });

  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: true,
    emailNotifications: true,
    smsNotifications: false,
  });

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    alert('✅ Perfil Atualizado!\n\nSuas informações de perfil foram salvas com sucesso.');
  };

  const handleChangePassword = () => {
    if (securityData.newPassword !== securityData.confirmPassword) {
      alert('❌ As senhas não coincidem!');
      return;
    }
    alert('✅ Senha Alterada!\n\nSua senha foi atualizada com sucesso.');
    setSecurityData({
      ...securityData,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const handleSaveNotifications = () => {
    alert('✅ Preferências de Notificação Salvas!\n\nSuas configurações de notificação foram atualizadas.');
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/50 backdrop-blur-sm mb-6">
              <User className="h-5 w-5 text-blue-500" />
              <span className="text-sm font-semibold text-blue-500 uppercase tracking-wider">
                Gerenciamento de Conta
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Configurações de Perfil
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Gerencie suas informações de conta, configurações de segurança e preferências de notificação.
            </p>
          </div>
        </div>
      </section>

      {/* Settings Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-black/40 mb-8">
              <TabsTrigger value="profile" className="data-[state=active]:bg-blue-600">
                <User className="h-4 w-4 mr-2" />
                Perfil
              </TabsTrigger>
              <TabsTrigger value="security" className="data-[state=active]:bg-amber-600">
                <Shield className="h-4 w-4 mr-2" />
                Segurança
              </TabsTrigger>
              <TabsTrigger value="notifications" className="data-[state=active]:bg-green-600">
                <Bell className="h-4 w-4 mr-2" />
                Notificações
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              {/* Avatar Section */}
              <Card className="glass-effect border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Foto de Perfil
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Envie um novo avatar para sua conta
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-6">
                    <Avatar className="h-24 w-24 ring-4 ring-blue-500/50">
                      <AvatarImage src={avatarPreview} alt="Profile" />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-3xl font-bold">
                        JD
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        className="bg-black/40 border-white/20 text-white file:bg-blue-600 file:text-white file:border-0 file:px-4 file:py-2 file:rounded"
                      />
                      <p className="text-xs text-gray-400">
                        Máx. 5MB. Formatos aceitos: JPG, PNG, GIF
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Personal Information */}
              <Card className="glass-effect border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Informações Pessoais
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Atualize seus dados pessoais
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-white">
                        Nome Completo
                      </Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="bg-black/40 border-white/20 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="role" className="text-white">
                        Cargo
                      </Label>
                      <div className="flex items-center h-10 px-3 rounded-md bg-black/40 border border-white/20">
                        <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                          {profileData.role}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-white flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Endereço de Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className="bg-black/40 border-white/20 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-white flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        Número de Telefone
                      </Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        className="bg-black/40 border-white/20 text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio" className="text-white">
                      Biografia
                    </Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                      className="bg-black/40 border-white/20 text-white min-h-[100px]"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Location Information */}
              <Card className="glass-effect border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Informações de Localização
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Atualize seus detalhes de localização
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="state" className="text-white">
                        Estado
                      </Label>
                      <Select
                        value={profileData.state}
                        onValueChange={(value) => setProfileData({ ...profileData, state: value })}
                      >
                        <SelectTrigger className="bg-black/40 border-white/20 text-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-black/95 border-white/10">
                          <SelectItem value="São Paulo">São Paulo</SelectItem>
                          <SelectItem value="Rio de Janeiro">Rio de Janeiro</SelectItem>
                          <SelectItem value="Brasília">Brasília</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-white">
                        Cidade
                      </Label>
                      <Input
                        id="city"
                        value={profileData.city}
                        onChange={(e) => setProfileData({ ...profileData, city: e.target.value })}
                        className="bg-black/40 border-white/20 text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-white">
                      Endereço
                    </Label>
                    <Input
                      id="address"
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      className="bg-black/40 border-white/20 text-white"
                    />
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Button onClick={handleSaveProfile} className="bg-blue-600 hover:bg-blue-700 flex-1">
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Alterações
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  Cancelar
                </Button>
              </div>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              {/* Change Password */}
              <Card className="glass-effect border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Key className="h-5 w-5" />
                    Alterar Senha
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Atualize a senha da sua conta
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword" className="text-white">
                      Senha Atual
                    </Label>
                    <div className="relative">
                      <Input
                        id="currentPassword"
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={securityData.currentPassword}
                        onChange={(e) =>
                          setSecurityData({ ...securityData, currentPassword: e.target.value })
                        }
                        className="bg-black/40 border-white/20 text-white pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      >
                        {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="newPassword" className="text-white">
                      Nova Senha
                    </Label>
                    <div className="relative">
                      <Input
                        id="newPassword"
                        type={showNewPassword ? 'text' : 'password'}
                        value={securityData.newPassword}
                        onChange={(e) =>
                          setSecurityData({ ...securityData, newPassword: e.target.value })
                        }
                        className="bg-black/40 border-white/20 text-white pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-gray-400">
                      Mín. 6 caracteres, 1 maiúscula, 1 número
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-white">
                      Confirmar Nova Senha
                    </Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={securityData.confirmPassword}
                      onChange={(e) =>
                        setSecurityData({ ...securityData, confirmPassword: e.target.value })
                      }
                      className="bg-black/40 border-white/20 text-white"
                    />
                  </div>

                  <Button onClick={handleChangePassword} className="bg-amber-600 hover:bg-amber-700">
                    <Key className="h-4 w-4 mr-2" />
                    Atualizar Senha
                  </Button>
                </CardContent>
              </Card>

              {/* Two-Factor Authentication */}
              <Card className="glass-effect border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Autenticação de Dois Fatores
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Adicione uma camada extra de segurança à sua conta
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 border border-white/10">
                    <div className="flex items-center gap-3">
                      {securityData.twoFactorEnabled ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-red-500" />
                      )}
                      <div>
                        <p className="text-white font-medium">Autenticação de Dois Fatores</p>
                        <p className="text-sm text-gray-400">
                          {securityData.twoFactorEnabled ? 'Atualmente ativada' : 'Atualmente desativada'}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant={securityData.twoFactorEnabled ? 'outline' : 'default'}
                      className={
                        securityData.twoFactorEnabled
                          ? 'border-red-500/30 text-red-400 hover:bg-red-500/10'
                          : 'bg-green-600 hover:bg-green-700'
                      }
                      onClick={() =>
                        setSecurityData({
                          ...securityData,
                          twoFactorEnabled: !securityData.twoFactorEnabled,
                        })
                      }
                    >
                      {securityData.twoFactorEnabled ? 'Desativar' : 'Ativar'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="glass-effect border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Preferências de Notificação
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Escolha como você quer receber notificações
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 border border-white/10">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-white font-medium">Notificações por Email</p>
                        <p className="text-sm text-gray-400">
                          Receba atualizações por email
                        </p>
                      </div>
                    </div>
                    <Button
                      variant={securityData.emailNotifications ? 'default' : 'outline'}
                      className={
                        securityData.emailNotifications
                          ? 'bg-green-600 hover:bg-green-700'
                          : 'border-white/30 text-white hover:bg-white/10'
                      }
                      onClick={() =>
                        setSecurityData({
                          ...securityData,
                          emailNotifications: !securityData.emailNotifications,
                        })
                      }
                    >
                      {securityData.emailNotifications ? 'Ativado' : 'Desativado'}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-black/20 border border-white/10">
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="text-white font-medium">Notificações por SMS</p>
                        <p className="text-sm text-gray-400">
                          Receba atualizações por mensagem de texto
                        </p>
                      </div>
                    </div>
                    <Button
                      variant={securityData.smsNotifications ? 'default' : 'outline'}
                      className={
                        securityData.smsNotifications
                          ? 'bg-green-600 hover:bg-green-700'
                          : 'border-white/30 text-white hover:bg-white/10'
                      }
                      onClick={() =>
                        setSecurityData({
                          ...securityData,
                          smsNotifications: !securityData.smsNotifications,
                        })
                      }
                    >
                      {securityData.smsNotifications ? 'Ativado' : 'Desativado'}
                    </Button>
                  </div>

                  <Button onClick={handleSaveNotifications} className="bg-green-600 hover:bg-green-700 w-full">
                    <Save className="h-4 w-4 mr-2" />
                    Salvar Preferências de Notificação
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
