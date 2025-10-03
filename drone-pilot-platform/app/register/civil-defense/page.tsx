'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Shield,
  User,
  MapPin,
  Building2,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  AlertCircle,
} from 'lucide-react';

export default function CivilDefenseRegistrationPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string>('');

  // Form state
  const [formData, setFormData] = useState({
    // Personal Info
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    avatar: '',

    // Organization
    organization: '',
    organizationType: '',
    otherOrganizationType: '',
    position: '',
    department: '',

    // Location
    state: '',
    city: '',
    address: '',

    // Coverage Area
    coverageState: '',
    coverageCity: '',
    coverageDescription: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const brazilianStates = [
    'Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Distrito Federal',
    'Espírito Santo', 'Goiás', 'Maranhão', 'Mato Grosso', 'Mato Grosso do Sul',
    'Minas Gerais', 'Pará', 'Paraíba', 'Paraná', 'Pernambuco', 'Piauí',
    'Rio de Janeiro', 'Rio Grande do Norte', 'Rio Grande do Sul', 'Rondônia',
    'Roraima', 'Santa Catarina', 'São Paulo', 'Sergipe', 'Tocantins'
  ];

  const organizationTypes = [
    'Defesa Civil Municipal',
    'Defesa Civil Estadual',
    'Corpo de Bombeiros',
    'Polícia Militar',
    'Serviços de Emergência',
    'Agência Ambiental',
    'Outro'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, avatar: 'O tamanho do arquivo deve ser menor que 5MB' }));
        return;
      }

      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, avatar: 'O arquivo deve ser uma imagem' }));
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setErrors(prev => ({ ...prev, avatar: '' }));
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
      if (!formData.email.trim()) newErrors.email = 'E-mail é obrigatório';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'E-mail inválido';

      if (!formData.password) newErrors.password = 'Senha é obrigatória';
      else if (formData.password.length < 6) newErrors.password = 'A senha deve ter no mínimo 6 caracteres';
      else if (!/[A-Z]/.test(formData.password)) newErrors.password = 'A senha deve conter pelo menos 1 letra maiúscula';
      else if (!/[0-9]/.test(formData.password)) newErrors.password = 'A senha deve conter pelo menos 1 número';

      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'As senhas não coincidem';
      if (!formData.phone.trim()) newErrors.phone = 'Telefone é obrigatório';
    }

    if (currentStep === 2) {
      if (!formData.organization.trim()) newErrors.organization = 'Nome da organização é obrigatório';
      if (!formData.organizationType) newErrors.organizationType = 'Tipo de organização é obrigatório';
      if (formData.organizationType === 'Outro' && !formData.otherOrganizationType.trim()) {
        newErrors.otherOrganizationType = 'Por favor, especifique o tipo de organização';
      }
      if (!formData.position.trim()) newErrors.position = 'Cargo é obrigatório';
    }

    if (currentStep === 3) {
      if (!formData.state) newErrors.state = 'Estado é obrigatório';
      if (!formData.city.trim()) newErrors.city = 'Cidade é obrigatória';
    }

    if (currentStep === 4) {
      if (!formData.coverageState) newErrors.coverageState = 'Estado de cobertura é obrigatório';
      if (!formData.coverageCity.trim()) newErrors.coverageCity = 'Área de cobertura é obrigatória';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    if (validateStep(4)) {
      console.log('Registering civil defense:', formData);
      alert('✅ Cadastro Realizado com Sucesso!\n\nSeu perfil de defesa civil foi criado e está aguardando verificação do administrador. Você receberá um e-mail de boas-vindas em breve com instruções sobre como enviar solicitações de voo.');
      router.push('/login');
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1587911150452-b4b8c2cd01f6?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/50 backdrop-blur-sm mb-6">
            <Shield className="h-5 w-5 text-blue-500" />
            <span className="text-sm font-semibold text-blue-500 uppercase tracking-wider">
              Serviços de Emergência
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cadastro de Defesa Civil
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Registre sua organização para solicitar suporte de drones em operações de emergência
          </p>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Informações Pessoais', icon: User },
              { num: 2, label: 'Organização', icon: Building2 },
              { num: 3, label: 'Localização', icon: MapPin },
              { num: 4, label: 'Área de Cobertura', icon: Shield }
            ].map((s, index) => (
              <div key={s.num} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                      step >= s.num
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-700 text-gray-400'
                    }`}
                  >
                    {step > s.num ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <s.icon className="h-6 w-6" />
                    )}
                  </div>
                  <span className={`text-sm font-medium ${step >= s.num ? 'text-white' : 'text-gray-500'}`}>
                    {s.label}
                  </span>
                </div>
                {index < 3 && (
                  <div className={`h-1 flex-1 mx-2 ${step > s.num ? 'bg-blue-600' : 'bg-gray-700'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-3xl">
          <Card className="glass-effect border-white/10">
            <CardHeader>
              <CardTitle className="text-white text-2xl">
                {step === 1 && 'Informações Pessoais'}
                {step === 2 && 'Detalhes da Organização'}
                {step === 3 && 'Localização do Escritório'}
                {step === 4 && 'Área de Cobertura do Serviço'}
              </CardTitle>
              <CardDescription className="text-gray-400">
                Etapa {step} de 4 - Por favor, preencha todos os campos obrigatórios
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Personal Info */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">
                      Nome Completo <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="Carlos Oliveira"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">
                      Endereço de E-mail Oficial <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="defesa.civil@city.gov.br"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
                    <p className="text-xs text-gray-400">
                      Por favor, use seu e-mail oficial do governo/organização
                    </p>
                    {errors.email && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-white">
                        Senha <span className="text-red-500">*</span>
                      </Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={(e) => handleInputChange('password', e.target.value)}
                          className="bg-black/40 border-white/20 text-white pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      <p className="text-xs text-gray-400">
                        Mín. 6 caracteres, 1 maiúscula, 1 número
                      </p>
                      {errors.password && (
                        <p className="text-red-400 text-sm flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors.password}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-white">
                        Confirmar Senha <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        className="bg-black/40 border-white/20 text-white"
                      />
                      {errors.confirmPassword && (
                        <p className="text-red-400 text-sm flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white">
                      Telefone de Contato <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="phone"
                      placeholder="+55 11 3333-4444"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
                    {errors.phone && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="avatar" className="text-white">
                      Foto de Perfil (Opcional)
                    </Label>
                    <div className="flex items-center gap-4">
                      {avatarPreview && (
                        <img
                          src={avatarPreview}
                          alt="Pré-visualização do avatar"
                          className="w-20 h-20 rounded-full object-cover ring-2 ring-blue-500/50"
                        />
                      )}
                      <div className="flex-1">
                        <Input
                          id="avatar"
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarChange}
                          className="bg-black/40 border-white/20 text-white file:bg-blue-600 file:text-white file:border-0 file:px-4 file:py-2 file:rounded"
                        />
                        <p className="text-xs text-gray-400 mt-1">
                          Máx. 5MB. Formatos aceitos: JPG, PNG
                        </p>
                      </div>
                    </div>
                    {errors.avatar && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.avatar}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Step 2: Organization */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="organization" className="text-white">
                      Nome da Organização <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="organization"
                      placeholder="Defesa Civil de São Paulo"
                      value={formData.organization}
                      onChange={(e) => handleInputChange('organization', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
                    {errors.organization && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="organizationType" className="text-white">
                      Tipo de Organização <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.organizationType}
                      onValueChange={(value) => handleInputChange('organizationType', value)}
                    >
                      <SelectTrigger className="bg-black/40 border-white/20 text-white">
                        <SelectValue placeholder="Selecione o tipo de organização" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/95 border-white/10">
                        {organizationTypes.map((type) => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.organizationType && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.organizationType}
                      </p>
                    )}
                  </div>

                  {formData.organizationType === 'Outro' && (
                    <div className="space-y-2">
                      <Label htmlFor="otherOrganizationType" className="text-white">
                        Especificar Tipo de Organização <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="otherOrganizationType"
                        placeholder="Digite o tipo de organização"
                        value={formData.otherOrganizationType}
                        onChange={(e) => handleInputChange('otherOrganizationType', e.target.value)}
                        className="bg-black/40 border-white/20 text-white"
                      />
                      {errors.otherOrganizationType && (
                        <p className="text-red-400 text-sm flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors.otherOrganizationType}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="position" className="text-white">
                      Seu Cargo/Função <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="position"
                      placeholder="Coordenador, Chefe de Operações, etc."
                      value={formData.position}
                      onChange={(e) => handleInputChange('position', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
                    {errors.position && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.position}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department" className="text-white">
                      Departamento (Opcional)
                    </Label>
                    <Input
                      id="department"
                      placeholder="Operações, Planejamento, etc."
                      value={formData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Location */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                    <p className="text-sm text-blue-400">
                      Por favor, forneça o endereço da sua sede ou escritório principal.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="state" className="text-white">
                      Estado <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                      <SelectTrigger className="bg-black/40 border-white/20 text-white">
                        <SelectValue placeholder="Selecione o estado" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/95 border-white/10 max-h-[300px]">
                        {brazilianStates.map((state) => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.state && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.state}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city" className="text-white">
                      Cidade <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="city"
                      placeholder="São Paulo"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
                    {errors.city && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-white">
                      Endereço Completo (Opcional)
                    </Label>
                    <Textarea
                      id="address"
                      placeholder="Rua, número, bairro, CEP, etc."
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className="bg-black/40 border-white/20 text-white min-h-[80px]"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Coverage Area */}
              {step === 4 && (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30">
                    <p className="text-sm text-amber-400">
                      Especifique a área geográfica onde você pode precisar de suporte de drones para operações de emergência.
                      Isso nos ajuda a conectar suas solicitações com pilotos próximos.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coverageState" className="text-white">
                      Estado Principal de Atendimento <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.coverageState}
                      onValueChange={(value) => handleInputChange('coverageState', value)}
                    >
                      <SelectTrigger className="bg-black/40 border-white/20 text-white">
                        <SelectValue placeholder="Selecione o estado" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/95 border-white/10 max-h-[300px]">
                        {brazilianStates.map((state) => (
                          <SelectItem key={state} value={state}>{state}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.coverageState && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.coverageState}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coverageCity" className="text-white">
                      Descrição da Área de Atendimento <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="coverageCity"
                      placeholder="Região metropolitana de São Paulo, cidades vizinhas, etc."
                      value={formData.coverageCity}
                      onChange={(e) => handleInputChange('coverageCity', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
                    {errors.coverageCity && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.coverageCity}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="coverageDescription" className="text-white">
                      Detalhes Adicionais de Cobertura (Opcional)
                    </Label>
                    <Textarea
                      id="coverageDescription"
                      placeholder="Descreva quaisquer regiões, distritos ou áreas específicas pelas quais você é responsável..."
                      value={formData.coverageDescription}
                      onChange={(e) => handleInputChange('coverageDescription', e.target.value)}
                      className="bg-black/40 border-white/20 text-white min-h-[100px]"
                    />
                  </div>

                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                    <h4 className="font-semibold text-blue-400 mb-2">Resumo do Cadastro</h4>
                    <div className="space-y-1 text-sm text-gray-300">
                      <p><strong>Nome:</strong> {formData.name}</p>
                      <p><strong>E-mail:</strong> {formData.email}</p>
                      <p><strong>Organização:</strong> {formData.organization}</p>
                      <p><strong>Cargo:</strong> {formData.position}</p>
                      <p><strong>Localização:</strong> {formData.city}, {formData.state}</p>
                      <p><strong>Cobertura:</strong> {formData.coverageCity}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-4">
                {step > 1 && (
                  <Button
                    onClick={handleBack}
                    variant="outline"
                    className="flex-1 border-white/30 text-white hover:bg-white/10"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Voltar
                  </Button>
                )}
                {step < 4 ? (
                  <Button
                    onClick={handleNext}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    Continuar
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Concluir Cadastro
                  </Button>
                )}
              </div>

              <div className="text-center text-sm text-gray-400 pt-4 border-t border-white/10">
                Já tem uma conta?{' '}
                <Link href="/login" className="text-blue-500 hover:text-blue-400 font-semibold">
                  Faça login aqui
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
