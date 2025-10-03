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
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import {
  Plane,
  User,
  MapPin,
  Award,
  Shield,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Upload,
  Eye,
  EyeOff,
  AlertCircle,
} from 'lucide-react';

export default function PilotRegistrationPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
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

    // Location
    state: '',
    city: '',
    address: '',

    // Professional Info
    experience: '',
    certifications: [] as string[],
    otherCertification: '',
    specializations: [] as string[],

    // Availability
    availabilityState: '',
    availabilityCity: '',
    observations: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const brazilianStates = [
    'Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Distrito Federal',
    'Espírito Santo', 'Goiás', 'Maranhão', 'Mato Grosso', 'Mato Grosso do Sul',
    'Minas Gerais', 'Pará', 'Paraíba', 'Paraná', 'Pernambuco', 'Piauí',
    'Rio de Janeiro', 'Rio Grande do Norte', 'Rio Grande do Sul', 'Rondônia',
    'Roraima', 'Santa Catarina', 'São Paulo', 'Sergipe', 'Tocantins'
  ];

  const certificationOptions = [
    'Certificado ANAC',
    'Resposta a Emergências',
    'Fotografia Aérea',
    'Imagem Térmica',
    'Operações Noturnas',
    'Outro'
  ];

  const specializationOptions = [
    'Busca e Resgate',
    'Avaliação de Desastres',
    'Monitoramento de Incêndios',
    'Vigilância de Enchentes',
    'Inspeção de Infraestrutura',
    'Mapeamento e Levantamento'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, avatar: 'O tamanho do arquivo deve ser menor que 5MB' }));
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, avatar: 'O arquivo deve ser uma imagem' }));
        return;
      }

      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setErrors(prev => ({ ...prev, avatar: '' }));
    }
  };

  const toggleCertification = (cert: string) => {
    if (formData.certifications.includes(cert)) {
      handleInputChange('certifications', formData.certifications.filter(c => c !== cert));
    } else {
      handleInputChange('certifications', [...formData.certifications, cert]);
    }
  };

  const toggleSpecialization = (spec: string) => {
    if (formData.specializations.includes(spec)) {
      handleInputChange('specializations', formData.specializations.filter(s => s !== spec));
    } else {
      handleInputChange('specializations', [...formData.specializations, spec]);
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Nome é obrigatório';
      if (!formData.email.trim()) newErrors.email = 'E-mail é obrigatório';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'E-mail inválido';

      if (!formData.password) newErrors.password = 'Senha é obrigatória';
      else if (formData.password.length < 6) newErrors.password = 'A senha deve ter pelo menos 6 caracteres';
      else if (!/[A-Z]/.test(formData.password)) newErrors.password = 'A senha deve conter pelo menos 1 letra maiúscula';
      else if (!/[0-9]/.test(formData.password)) newErrors.password = 'A senha deve conter pelo menos 1 número';

      if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'As senhas não coincidem';
      if (!formData.phone.trim()) newErrors.phone = 'Telefone é obrigatório';
    }

    if (currentStep === 2) {
      if (!formData.state) newErrors.state = 'Estado é obrigatório';
      if (!formData.city.trim()) newErrors.city = 'Cidade é obrigatória';
    }

    if (currentStep === 3) {
      if (!formData.experience) newErrors.experience = 'Nível de experiência é obrigatório';
      if (formData.certifications.length === 0) newErrors.certifications = 'Selecione pelo menos uma certificação';
      if (formData.certifications.includes('Outro') && !formData.otherCertification.trim()) {
        newErrors.otherCertification = 'Por favor, especifique sua certificação';
      }
    }

    if (currentStep === 4) {
      if (!formData.availabilityState) newErrors.availabilityState = 'Estado de disponibilidade é obrigatório';
      if (!formData.availabilityCity.trim()) newErrors.availabilityCity = 'Cidade de disponibilidade é obrigatória';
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
      console.log('Registering pilot:', formData);
      alert('✅ Cadastro Realizado com Sucesso!\n\nSeu perfil foi criado e está aguardando verificação do administrador. Você receberá um e-mail de boas-vindas em breve.');
      router.push('/login');
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 sm:px-6 lg:px-8"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.9)), url('https://images.unsplash.com/photo-1508614999368-9260051292e5?w=1920&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 military-pattern" />
        <div className="container mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/50 backdrop-blur-sm mb-6">
            <Plane className="h-5 w-5 text-amber-500" />
            <span className="text-sm font-semibold text-amber-500 uppercase tracking-wider">
              Junte-se à Nossa Equipe
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cadastro de Piloto Voluntário de Drone
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Junte-se à nossa rede de pilotos certificados apoiando operações de resposta a emergências
          </p>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-black/40 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Dados Pessoais', icon: User },
              { num: 2, label: 'Localização', icon: MapPin },
              { num: 3, label: 'Credenciais', icon: Award },
              { num: 4, label: 'Disponibilidade', icon: Shield }
            ].map((s, index) => (
              <div key={s.num} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                      step >= s.num
                        ? 'bg-amber-600 text-white'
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
                  <div className={`h-1 flex-1 mx-2 ${step > s.num ? 'bg-amber-600' : 'bg-gray-700'}`} />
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
                {step === 2 && 'Detalhes de Localização'}
                {step === 3 && 'Credenciais Profissionais'}
                {step === 4 && 'Informações de Disponibilidade'}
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
                      placeholder="João Silva"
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
                      Endereço de E-mail <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="piloto@exemplo.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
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
                      Número de Telefone <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="phone"
                      placeholder="+55 11 98765-4321"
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
                      Avatar de Perfil (Opcional)
                    </Label>
                    <div className="flex items-center gap-4">
                      {avatarPreview && (
                        <img
                          src={avatarPreview}
                          alt="Pré-visualização do avatar"
                          className="w-20 h-20 rounded-full object-cover ring-2 ring-amber-500/50"
                        />
                      )}
                      <div className="flex-1">
                        <Input
                          id="avatar"
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarChange}
                          className="bg-black/40 border-white/20 text-white file:bg-amber-600 file:text-white file:border-0 file:px-4 file:py-2 file:rounded"
                        />
                        <p className="text-xs text-gray-400 mt-1">
                          Máx. 5MB. Formatos aceitos: JPG, PNG, GIF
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

              {/* Step 2: Location */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="state" className="text-white">
                      Estado <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.state} onValueChange={(value) => handleInputChange('state', value)}>
                      <SelectTrigger className="bg-black/40 border-white/20 text-white">
                        <SelectValue placeholder="Selecione seu estado" />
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
                      Endereço (Opcional)
                    </Label>
                    <Textarea
                      id="address"
                      placeholder="Rua, bairro, etc."
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className="bg-black/40 border-white/20 text-white min-h-[80px]"
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Credentials */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="experience" className="text-white">
                      Nível de Experiência <span className="text-red-500">*</span>
                    </Label>
                    <Select value={formData.experience} onValueChange={(value) => handleInputChange('experience', value)}>
                      <SelectTrigger className="bg-black/40 border-white/20 text-white">
                        <SelectValue placeholder="Selecione sua experiência" />
                      </SelectTrigger>
                      <SelectContent className="bg-black/95 border-white/10">
                        <SelectItem value="Less than 1 year">Menos de 1 ano</SelectItem>
                        <SelectItem value="1-2 years">1-2 anos</SelectItem>
                        <SelectItem value="3-5 years">3-5 anos</SelectItem>
                        <SelectItem value="5+ years">5+ anos</SelectItem>
                        <SelectItem value="10+ years">10+ anos</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.experience && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.experience}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white">
                      Certificações <span className="text-red-500">*</span>
                    </Label>
                    <p className="text-sm text-gray-400">Selecione todas que se aplicam</p>
                    <div className="space-y-2">
                      {certificationOptions.map((cert) => (
                        <div key={cert} className="flex items-center space-x-2">
                          <Checkbox
                            id={cert}
                            checked={formData.certifications.includes(cert)}
                            onCheckedChange={() => toggleCertification(cert)}
                            className="border-white/20"
                          />
                          <label
                            htmlFor={cert}
                            className="text-sm text-gray-300 cursor-pointer"
                          >
                            {cert}
                          </label>
                        </div>
                      ))}
                    </div>
                    {errors.certifications && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.certifications}
                      </p>
                    )}
                  </div>

                  {formData.certifications.includes('Outro') && (
                    <div className="space-y-2">
                      <Label htmlFor="otherCertification" className="text-white">
                        Especifique Outra Certificação <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="otherCertification"
                        placeholder="Digite sua certificação"
                        value={formData.otherCertification}
                        onChange={(e) => handleInputChange('otherCertification', e.target.value)}
                        className="bg-black/40 border-white/20 text-white"
                      />
                      {errors.otherCertification && (
                        <p className="text-red-400 text-sm flex items-center gap-1">
                          <AlertCircle className="h-4 w-4" />
                          {errors.otherCertification}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label className="text-white">
                      Especializações (Opcional)
                    </Label>
                    <p className="text-sm text-gray-400">Selecione suas áreas de especialização</p>
                    <div className="grid md:grid-cols-2 gap-2">
                      {specializationOptions.map((spec) => (
                        <div key={spec} className="flex items-center space-x-2">
                          <Checkbox
                            id={spec}
                            checked={formData.specializations.includes(spec)}
                            onCheckedChange={() => toggleSpecialization(spec)}
                            className="border-white/20"
                          />
                          <label
                            htmlFor={spec}
                            className="text-sm text-gray-300 cursor-pointer"
                          >
                            {spec}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Availability */}
              {step === 4 && (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                    <p className="text-sm text-blue-400">
                      Por favor, especifique onde você está disponível para responder a solicitações de emergência.
                      Isso nos ajuda a conectá-lo com missões próximas.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="availabilityState" className="text-white">
                      Disponível no Estado <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={formData.availabilityState}
                      onValueChange={(value) => handleInputChange('availabilityState', value)}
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
                    {errors.availabilityState && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.availabilityState}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="availabilityCity" className="text-white">
                      Disponível na Cidade/Região <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="availabilityCity"
                      placeholder="São Paulo e regiões próximas"
                      value={formData.availabilityCity}
                      onChange={(e) => handleInputChange('availabilityCity', e.target.value)}
                      className="bg-black/40 border-white/20 text-white"
                    />
                    {errors.availabilityCity && (
                      <p className="text-red-400 text-sm flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        {errors.availabilityCity}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="observations" className="text-white">
                      Observações Adicionais (Opcional)
                    </Label>
                    <Textarea
                      id="observations"
                      placeholder="Ex: Disponível fins de semana e noites, posso viajar até 100km, etc."
                      value={formData.observations}
                      onChange={(e) => handleInputChange('observations', e.target.value)}
                      className="bg-black/40 border-white/20 text-white min-h-[100px]"
                    />
                    <p className="text-xs text-gray-400">
                      Inclua qualquer informação relevante sobre sua disponibilidade, tempo de resposta ou área de cobertura
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30">
                    <h4 className="font-semibold text-amber-400 mb-2">Resumo do Cadastro</h4>
                    <div className="space-y-1 text-sm text-gray-300">
                      <p><strong>Nome:</strong> {formData.name}</p>
                      <p><strong>E-mail:</strong> {formData.email}</p>
                      <p><strong>Localização:</strong> {formData.city}, {formData.state}</p>
                      <p><strong>Experiência:</strong> {formData.experience}</p>
                      <p><strong>Certificações:</strong> {formData.certifications.join(', ')}</p>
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
                    className="flex-1 bg-amber-600 hover:bg-amber-700"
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
                <Link href="/login" className="text-amber-500 hover:text-amber-400 font-semibold">
                  Entre aqui
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
