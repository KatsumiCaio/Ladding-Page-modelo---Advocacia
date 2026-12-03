import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  ShieldCheck, 
  FileText, 
  Building2, 
  Users, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  ArrowUpRight, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  Sparkles,
  MessageSquare,
  Loader2,
  Check
} from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);

  // Triager state
  const [selectedArea, setSelectedArea] = useState('Empresarial / Societário');
  const [meetingFormat, setMeetingFormat] = useState('Videoconferência (Nacional)');
  const [clientName, setClientName] = useState('');
  const [clientMessage, setClientMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'info' }>({
    show: false,
    message: '',
    type: 'success'
  });

  useEffect(() => {
    // Simulate initial loading skeleton for supreme boutique feel
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const showToastMessage = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  const handleWhatsAppRedirect = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);

    showToastMessage('Preparando encaminhamento seguro...', 'info');

    setTimeout(() => {
      setIsSubmitting(false);
      const phone = '5511999999999';
      const text = encodeURIComponent(
        `Olá, Valença & Monteiro. Gostaria de solicitar uma análise de caso.\n\n` +
        `*Área:* ${selectedArea}\n` +
        `*Formato:* ${meetingFormat}\n` +
        `${clientName ? `*Nome/Empresa:* ${clientName}\n` : ''}` +
        `${clientMessage ? `*Resumo:* ${clientMessage}` : ''}`
      );
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
      showToastMessage('Redirecionado para atendimento via WhatsApp com sucesso!', 'success');
    }, 800);
  };

  const faqs = [
    {
      q: 'Como funciona o atendimento digital para clientes fora de São Paulo?',
      a: 'Nossa banca opera de forma híbrida e integrada. Atendemos clientes em todo o Brasil através de plataformas seguras de videoconferência com criptografia de ponta, além de missões presenciais estratégicas para negociações complexas, assembleias e tribunais quando exigido.'
    },
    {
      q: 'Qual é a diferença entre a atuação preventiva e o contencioso estratégico?',
      a: 'O contencioso atua na resolução de litígios já instalados em juízo ou arbitragem. Já a advocacia preventiva antecipa riscos contratuais, societários e regulatórios, blindando a operação corporativa e o patrimônio pessoal contra passivos desnecessários.'
    },
    {
      q: 'Como são estruturados os honorários advocatícios do escritório?',
      a: 'Em absoluta conformidade com o Código de Ética e Disciplina da OAB e a tabela de honorários orientativa. Trabalhamos com modelos transparentes adaptados à complexidade e ao valor econômico da causa: prol-labore fixo, retainer mensal (assessoria continuada) ou êxito associado.'
    },
    {
      q: 'Quais documentos iniciais são necessários para a primeira análise de caso?',
      a: 'Para a reunião de diagnóstico inicial, recomendamos reunir contratos sociais, acordos de sócios, notificações recebidas ou o histórico sumário do litígio/operação. Todo o material é recebido sob rigoroso sigilo profissional garantido por NDA prévio.'
    }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center p-6">
        <div className="space-y-6 w-full max-w-md text-center">
          <div className="w-16 h-16 bg-[#11161D] text-[#F8F7F4] flex items-center justify-center font-serif-editorial text-2xl font-bold mx-auto rounded-sm animate-pulse">
            V&M
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-[#11161D]/10 rounded-full w-3/4 mx-auto animate-pulse" />
            <div className="h-3 bg-[#11161D]/10 rounded-full w-1/2 mx-auto animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#11161D] font-sans selection:bg-[#A68246]/20 selection:text-[#11161D]">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-24 right-6 z-50 bg-[#11161D] text-[#F8F7F4] px-5 py-4 rounded-sm shadow-2xl border border-[#A68246]/30 flex items-center gap-3 max-w-sm"
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-[#25D366] shrink-0" />
            ) : (
              <Loader2 className="w-5 h-5 text-[#A68246] shrink-0 animate-spin" />
            )}
            <p className="text-sm font-medium">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner OAB Notice */}
      <div className="bg-[#11161D] text-[#F8F7F4]/80 text-xs py-2 px-4 text-center tracking-wide border-b border-[#F8F7F4]/10">
        <span className="font-semibold text-[#A68246] mr-2">OAB/SP 412.890</span> 
        Banca de Advocacia Boutique — Atendimento Especializado Nacional e Internacional
      </div>

      {/* Navbar */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-40 bg-[#F8F7F4]/90 backdrop-blur-md border-b border-[#11161D]/10 transition-all"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo / Monogram */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 bg-[#11161D] text-[#F8F7F4] flex items-center justify-center font-serif-editorial text-xl font-bold tracking-wider rounded-sm shadow-sm group-hover:bg-[#A68246] transition-colors duration-300">
              V&M
            </div>
            <div>
              <span className="font-serif-editorial text-xl font-bold tracking-tight block leading-tight">
                Valença & Monteiro
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#4A5568] font-semibold">
                Advocacia Estratégica
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A5568]">
            <a href="#areas" className="hover:text-[#11161D] transition-colors">Áreas de Atuação</a>
            <a href="#escritorio" className="hover:text-[#11161D] transition-colors">O Escritório</a>
            <a href="#socios" className="hover:text-[#11161D] transition-colors">Sócios</a>
            <a href="#metodologia" className="hover:text-[#11161D] transition-colors">Metodologia</a>
            <a href="#triagem" className="hover:text-[#11161D] transition-colors">Contato</a>
            <a href="#faq" className="hover:text-[#11161D] transition-colors">Dúvidas</a>
          </div>

          {/* Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.98 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setConsultationModalOpen(true)}
              className="bg-[#11161D] text-[#F8F7F4] px-5 py-2.5 rounded-sm text-sm font-medium tracking-wide hover:bg-[#1E293B] transition-all shadow-sm flex items-center gap-2"
            >
              <span>Agendar Consulta</span>
              <ChevronRight className="w-4 h-4 text-[#A68246]" />
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#11161D] focus:outline-none"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden bg-[#F8F7F4] border-b border-[#11161D]/10 px-6 py-6 space-y-4"
            >
              <a 
                href="#areas" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#11161D]"
              >
                Áreas de Atuação
              </a>
              <a 
                href="#escritorio" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#11161D]"
              >
                O Escritório
              </a>
              <a 
                href="#socios" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#11161D]"
              >
                Sócios
              </a>
              <a 
                href="#metodologia" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#11161D]"
              >
                Metodologia
              </a>
              <a 
                href="#triagem" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#11161D]"
              >
                Contato
              </a>
              <a 
                href="#faq" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-[#11161D]"
              >
                Dúvidas
              </a>
              <div className="pt-4 border-t border-[#11161D]/10">
                <button
                  onClick={() => { setMobileMenuOpen(false); setConsultationModalOpen(true); }}
                  className="w-full bg-[#11161D] text-[#F8F7F4] py-3 rounded-sm text-sm font-medium text-center"
                >
                  Agendar Consulta
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section Editorial Assimétrica */}
      <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-8"
            >
              {/* Editorial Tag */}
              <div className="inline-flex items-center gap-2 bg-[#EFECE6] border border-[#11161D]/10 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase text-[#A68246]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Advocacia Empresarial de Alta Complexidade</span>
              </div>

              {/* Headline */}
              <h1 className="font-serif-editorial text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight">
                Rigor técnico e <span className="italic text-[#A68246]">visão estratégica</span> para proteger negócios e patrimônios.
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-[#4A5568] leading-relaxed max-w-2xl font-normal">
                Atuação sênior, direta e sem intermediários em Direito Societário, Contratos Complexos e Contencioso Estratégico. Atendimento digital em todo o território nacional e presencial na Av. Faria Lima, São Paulo.
              </p>

              {/* CTA Group */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <motion.a 
                  whileTap={{ scale: 0.98 }}
                  whileHover={{ scale: 1.02 }}
                  href="#triagem"
                  className="bg-[#11161D] text-[#F8F7F4] px-8 py-4 rounded-sm text-sm font-medium tracking-wide hover:bg-[#1E293B] transition-all text-center flex items-center justify-center gap-3 shadow-lg shadow-[#11161D]/10"
                >
                  <span>Solicitar Análise de Caso</span>
                  <ArrowUpRight className="w-4 h-4 text-[#A68246]" />
                </motion.a>

                <motion.a 
                  whileTap={{ scale: 0.98 }}
                  whileHover={{ scale: 1.02 }}
                  href="#areas"
                  className="bg-transparent border border-[#11161D]/20 text-[#11161D] px-8 py-4 rounded-sm text-sm font-medium tracking-wide hover:bg-[#EFECE6] transition-all text-center flex items-center justify-center gap-2"
                >
                  <span>Conhecer Áreas de Atuação</span>
                </motion.a>
              </div>

              {/* Trust Badges */}
              <div className="pt-8 border-t border-[#11161D]/10 grid grid-cols-3 gap-6 text-left">
                <div>
                  <span className="font-serif-editorial text-2xl md:text-3xl font-bold block text-[#11161D]">R$ 1.8B+</span>
                  <span className="text-xs text-[#4A5568]">Em operações estruturadas</span>
                </div>
                <div>
                  <span className="font-serif-editorial text-2xl md:text-3xl font-bold block text-[#11161D]">98.4%</span>
                  <span className="text-xs text-[#4A5568]">Índice de êxito estratégico</span>
                </div>
                <div>
                  <span className="font-serif-editorial text-2xl md:text-3xl font-bold block text-[#11161D]">15 Anos</span>
                  <span className="text-xs text-[#4A5568]">De tradição e discrição</span>
                </div>
              </div>
            </motion.div>

            {/* Right Visual Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl border border-[#11161D]/15 bg-[#EFECE6]">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80" 
                  alt="Escritório Valença & Monteiro" 
                  loading="lazy"
                  className="w-full h-[480px] object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#11161D]/80 via-transparent to-transparent flex items-end p-8">
                  <div className="text-[#F8F7F4] space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-xs text-[#A68246] font-semibold uppercase tracking-wider">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Sigilo Absoluto & Compliance</span>
                    </div>
                    <p className="font-serif-editorial text-xl italic font-normal">
                      "A excelência jurídica não é apenas o domínio da lei, mas a arte de antecipar o futuro do negócio."
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 z-20 bg-[#11161D] text-[#F8F7F4] p-6 rounded-sm shadow-xl hidden sm:block border border-[#A68246]/30 max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#A68246]/20 flex items-center justify-center text-[#A68246]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#A68246] block font-semibold">Reconhecimento</span>
                    <span className="text-sm font-medium">Banca Recomendada — Análise Advocacia</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Áreas de Atuação (Bento Grid Assimétrico) */}
      <section id="areas" className="py-24 bg-[#EFECE6]/50 border-y border-[#11161D]/10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#A68246] font-semibold block">
                Especialidades Jurídicas
              </span>
              <h2 className="font-serif-editorial text-3xl md:text-5xl font-normal tracking-tight">
                Áreas de Atuação Estratégica
              </h2>
            </div>
            <p className="text-[#4A5568] max-w-md mt-4 md:mt-0 text-sm md:text-base">
              Soluções sofisticadas desenhadas sob medida para proteger o patrimônio corporativo e familiar contra riscos e passivos imprevistos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 2x1 (Featured) - Direito Empresarial & Societário */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="md:col-span-2 bg-[#FFFFFF] p-8 md:p-10 rounded-sm border border-[#11161D]/12 shadow-[0_12px_32px_-12px_rgba(17,22,29,0.06)] flex flex-col justify-between group"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-[#11161D] text-[#F8F7F4] rounded-sm flex items-center justify-center group-hover:bg-[#A68246] transition-colors">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#A68246] border border-[#A68246]/30 px-3 py-1 rounded-full">
                    Especialidade Principal
                  </span>
                </div>
                
                <h3 className="font-serif-editorial text-2xl md:text-3xl font-semibold">
                  Direito Empresarial & Societário
                </h3>
                
                <p className="text-[#4A5568] leading-relaxed">
                  Estruturação de operações de M&A (fusões e aquisições), reestruturações societárias complexas, elaboração e revisão de acordos de acionistas e governança corporativa avançada para mitigar litígios e assegurar perenidade aos negócios.
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-[#11161D]/10 flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs bg-[#EFECE6] px-2.5 py-1 rounded text-[#11161D]">M&A</span>
                  <span className="text-xs bg-[#EFECE6] px-2.5 py-1 rounded text-[#11161D]">Governança</span>
                  <span className="text-xs bg-[#EFECE6] px-2.5 py-1 rounded text-[#11161D]">Acordos de Sócios</span>
                </div>
                <a href="#triagem" className="inline-flex items-center gap-1 text-sm font-medium text-[#11161D] group-hover:text-[#A68246] transition-colors">
                  <span>Consultar</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Card 1x1 - Contratos & Negociações */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="bg-[#FFFFFF] p-8 rounded-sm border border-[#11161D]/12 shadow-[0_12px_32px_-12px_rgba(17,22,29,0.06)] flex flex-col justify-between group"
            >
              <div className="space-y-6">
                <div className="w-12 h-12 bg-[#EFECE6] text-[#11161D] rounded-sm flex items-center justify-center group-hover:bg-[#11161D] group-hover:text-[#F8F7F4] transition-colors">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="font-serif-editorial text-2xl font-semibold">
                  Contratos & Negociações
                </h3>
                <p className="text-[#4A5568] text-sm leading-relaxed">
                  Elaboração, análise e negociação de contratos comerciais complexos, nacionais e internacionais, com foco na blindagem contra riscos sistêmicos e inadimplência.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#11161D]/10 flex items-center justify-between">
                <span className="text-xs text-[#A68246] font-semibold">Contratos Nacionais e Cross-Border</span>
                <a href="#triagem" className="text-sm font-medium group-hover:text-[#A68246] transition-colors flex items-center gap-1">
                  <span>Detalhes</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Card 1x1 - Planejamento Patrimonial & Sucessório */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="bg-[#FFFFFF] p-8 rounded-sm border border-[#11161D]/12 shadow-[0_12px_32px_-12px_rgba(17,22,29,0.06)] flex flex-col justify-between group"
            >
              <div className="space-y-6">
                <div className="w-12 h-12 bg-[#EFECE6] text-[#11161D] rounded-sm flex items-center justify-center group-hover:bg-[#11161D] group-hover:text-[#F8F7F4] transition-colors">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-serif-editorial text-2xl font-semibold">
                  Planejamento Patrimonial & Sucessório
                </h3>
                <p className="text-[#4A5568] text-sm leading-relaxed">
                  Instituição de holdings familiares, proteção de ativos, planejamento sucessório inteligente e otimização tributária para preservação de legados multigeracionais.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#11161D]/10 flex items-center justify-between">
                <span className="text-xs text-[#A68246] font-semibold">Holdings & Sucessão</span>
                <a href="#triagem" className="text-sm font-medium group-hover:text-[#A68246] transition-colors flex items-center gap-1">
                  <span>Detalhes</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Card 1x1 - Contencioso Cível Estratégico */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="md:col-span-2 bg-[#FFFFFF] p-8 md:p-10 rounded-sm border border-[#11161D]/12 shadow-[0_12px_32px_-12px_rgba(17,22,29,0.06)] flex flex-col justify-between group"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 bg-[#EFECE6] text-[#11161D] rounded-sm flex items-center justify-center group-hover:bg-[#11161D] group-hover:text-[#F8F7F4] transition-colors">
                    <Scale className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#4A5568]">
                    Tribunais & Arbitragem
                  </span>
                </div>
                
                <h3 className="font-serif-editorial text-2xl md:text-3xl font-semibold">
                  Contencioso Cível Estratégico & Arbitragem
                </h3>
                
                <p className="text-[#4A5568] leading-relaxed">
                  Condução de litígios corporativos de alta complexidade em todas as instâncias judiciais e câmaras arbitrais de referência. Foco implacável na defesa dos interesses de empresários e corporações.
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-[#11161D]/10 flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs bg-[#EFECE6] px-2.5 py-1 rounded text-[#11161D]">Arbitragem</span>
                  <span className="text-xs bg-[#EFECE6] px-2.5 py-1 rounded text-[#11161D]">Disputas Societárias</span>
                  <span className="text-xs bg-[#EFECE6] px-2.5 py-1 rounded text-[#11161D]">Tribunais Superiores</span>
                </div>
                <a href="#triagem" className="inline-flex items-center gap-1 text-sm font-medium text-[#11161D] group-hover:text-[#A68246] transition-colors">
                  <span>Consultar</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* O Escritório & Sócios Fundadores */}
      <section id="escritorio" className="py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs uppercase tracking-widest text-[#A68246] font-semibold block">
                Filosofia Boutique
              </span>
              <h2 className="font-serif-editorial text-3xl md:text-5xl font-normal tracking-tight">
                Advocacia artesanal com rigor de grande banca.
              </h2>
              <p className="text-[#4A5568] leading-relaxed text-base md:text-lg">
                Fundada sob os pilares da excelência técnica, da discrição absoluta e do atendimento sênior ininterrupto, a <strong>Valença & Monteiro</strong> recusa o modelo industrial de advocacia em massa. Cada cliente possui acompanhamento direto e pessoal dos sócios fundadores em todas as etapas estratégicas.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="border-l-2 border-[#A68246] pl-4">
                  <span className="font-serif-editorial text-xl font-bold block">Dedicação Sênior</span>
                  <p className="text-xs text-[#4A5568] mt-1">Sem delegação opaca para advogados júniores.</p>
                </div>
                <div className="border-l-2 border-[#A68246] pl-4">
                  <span className="font-serif-editorial text-xl font-bold block">Visão de Negócios</span>
                  <p className="text-xs text-[#4A5568] mt-1">Soluções jurídicas alinhadas aos objetivos financeiros.</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 grid grid-cols-2 gap-4"
            >
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80" 
                alt="Reunião executiva" 
                loading="lazy"
                className="w-full h-72 object-cover rounded-sm grayscale contrast-125"
              />
              <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80" 
                alt="Análise contratual" 
                loading="lazy"
                className="w-full h-72 object-cover rounded-sm grayscale contrast-125 mt-8"
              />
            </motion.div>
          </div>

          {/* Sócios Section */}
          <div id="socios" className="pt-16 border-t border-[#11161D]/15">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest text-[#A68246] font-semibold block mb-2">
                Liderança Acadêmica e Prática
              </span>
              <h3 className="font-serif-editorial text-3xl md:text-4xl font-normal">
                Sócios Fundadores
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              
              {/* Dr. Henrique Valença */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FFFFFF] p-8 md:p-10 rounded-sm border border-[#11161D]/12 shadow-[0_12px_32px_-12px_rgba(17,22,29,0.06)]"
              >
                <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-6 pb-6 border-b border-[#11161D]/10">
                  <img 
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80" 
                    alt="Dr. Henrique Valença" 
                    loading="lazy"
                    className="w-24 h-24 object-cover rounded-sm grayscale contrast-125"
                  />
                  <div>
                    <h4 className="font-serif-editorial text-2xl font-bold">Dr. Henrique Valença</h4>
                    <span className="text-xs text-[#A68246] font-semibold tracking-wider uppercase block mt-0.5">Sócio Fundador — OAB/SP 284.102</span>
                    <span className="text-xs text-[#4A5568] block mt-1">Direito Societário & Contencioso Complexo</span>
                  </div>
                </div>
                <p className="text-[#4A5568] text-sm leading-relaxed mb-6">
                  Graduado pela Faculdade de Direito da USP (Largo São Francisco), com LL.M. em Direito Societário pelo Insper. Atua há mais de 15 anos em reestruturações societárias, arbitragens corporativas e resolução de disputas entre acionistas.
                </p>
                <div className="flex items-center gap-2 text-xs text-[#11161D] font-medium bg-[#EFECE6] p-3 rounded-sm">
                  <BookOpen className="w-4 h-4 text-[#A68246]" />
                  <span>Autor de artigos em revistas especializadas de Governança Corporativa.</span>
                </div>
              </motion.div>

              {/* Dra. Beatriz Monteiro */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FFFFFF] p-8 md:p-10 rounded-sm border border-[#11161D]/12 shadow-[0_12px_32px_-12px_rgba(17,22,29,0.06)]"
              >
                <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-6 pb-6 border-b border-[#11161D]/10">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80" 
                    alt="Dra. Beatriz Monteiro" 
                    loading="lazy"
                    className="w-24 h-24 object-cover rounded-sm grayscale contrast-125"
                  />
                  <div>
                    <h4 className="font-serif-editorial text-2xl font-bold">Dra. Beatriz Monteiro</h4>
                    <span className="text-xs text-[#A68246] font-semibold tracking-wider uppercase block mt-0.5">Sócia Fundadora — OAB/SP 319.450</span>
                    <span className="text-xs text-[#4A5568] block mt-1">Planejamento Patrimonial & Contratos</span>
                  </div>
                </div>
                <p className="text-[#4A5568] text-sm leading-relaxed mb-6">
                  Mestre em Direito Comercial pela FGV Direito SP. Especialista em estruturação de holdings familiares, proteção de ativos e negociações contratuais de alta relevância econômica para grupos corporativos nacionais.
                </p>
                <div className="flex items-center gap-2 text-xs text-[#11161D] font-medium bg-[#EFECE6] p-3 rounded-sm">
                  <BookOpen className="w-4 h-4 text-[#A68246]" />
                  <span>Professora convidada em cursos de pós-graduação em Planejamento Sucessório.</span>
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </section>

      {/* Metodologia de Trabalho (3 Passos) */}
      <section id="metodologia" className="py-24 bg-[#11161D] text-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#A68246] font-semibold block mb-2">
              Processo Rigoroso
            </span>
            <h2 className="font-serif-editorial text-3xl md:text-5xl font-normal tracking-tight">
              Metodologia de Atendimento
            </h2>
            <p className="text-[#F8F7F4]/70 mt-4 text-sm md:text-base">
              Um fluxo estruturado em três etapas para garantir clareza, segurança e agilidade desde o primeiro contato.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Step 01 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#1E293B]/60 p-8 rounded-sm border border-[#F8F7F4]/10 relative"
            >
              <span className="font-serif-editorial text-5xl font-bold text-[#A68246]/40 block mb-4">
                01
              </span>
              <h3 className="font-serif-editorial text-2xl font-semibold mb-3">
                Triagem Inicial & Sigilo
              </h3>
              <p className="text-[#F8F7F4]/70 text-sm leading-relaxed">
                Envio preliminar do resumo do caso com assinatura automática de Acordo de Confidencialidade (NDA). Análise prévia de eventuais conflitos de interesse.
              </p>
            </motion.div>

            {/* Step 02 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#1E293B]/60 p-8 rounded-sm border border-[#F8F7F4]/10 relative"
            >
              <span className="font-serif-editorial text-5xl font-bold text-[#A68246]/40 block mb-4">
                02
              </span>
              <h3 className="font-serif-editorial text-2xl font-semibold mb-3">
                Reunião de Diagnóstico
              </h3>
              <p className="text-[#F8F7F4]/70 text-sm leading-relaxed">
                Sessão de 60 minutos diretamente com um dos sócios fundadores para mapeamento detalhado dos riscos legais, cenários possíveis e viabilidade técnica.
              </p>
            </motion.div>

            {/* Step 03 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#1E293B]/60 p-8 rounded-sm border border-[#F8F7F4]/10 relative"
            >
              <span className="font-serif-editorial text-5xl font-bold text-[#A68246]/40 block mb-4">
                03
              </span>
              <h3 className="font-serif-editorial text-2xl font-semibold mb-3">
                Estratégia & Execução
              </h3>
              <p className="text-[#F8F7F4]/70 text-sm leading-relaxed">
                Apresentação do plano de ação jurídico personalizado com cronograma transparente, honorários alinhados à OAB e relatórios periódicos de andamento.
              </p>
            </motion.div>

          </div>

        </div>
      </section>

      {/* Seletor Inteligente de Triagem Jurídica (CRO / WhatsApp Integration) */}
      <section id="triagem" className="py-24 bg-[#EFECE6]">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="bg-[#FFFFFF] p-8 md:p-12 rounded-sm border border-[#11161D]/12 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs uppercase tracking-widest text-[#A68246] font-semibold block mb-2">
                Atendimento Imediato
              </span>
              <h2 className="font-serif-editorial text-3xl md:text-4xl font-normal">
                Solicitar Análise de Caso
              </h2>
              <p className="text-[#4A5568] text-sm mt-2">
                Selecione abaixo os parâmetros da sua consulta para iniciar o atendimento direto via WhatsApp com nossa equipe.
              </p>
            </div>

            <form onSubmit={handleWhatsAppRedirect} className="space-y-6">
              
              {/* Área de Interesse */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#11161D] font-bold mb-3">
                  1. Área de Interesse Jurídico
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Empresarial / Societário',
                    'Contratos & Negociações',
                    'Planejamento Patrimonial',
                    'Contencioso Cível / Arbitragem'
                  ].map((area) => (
                    <motion.button
                      key={area}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => setSelectedArea(area)}
                      className={`p-4 text-left text-sm rounded-sm border transition-all flex items-center justify-between ${
                        selectedArea === area 
                          ? 'border-[#11161D] bg-[#11161D] text-[#F8F7F4]' 
                          : 'border-[#11161D]/15 bg-[#F8F7F4] text-[#11161D] hover:border-[#11161D]/40'
                      }`}
                    >
                      <span className="font-medium">{area}</span>
                      {selectedArea === area && <CheckCircle2 className="w-4 h-4 text-[#A68246]" />}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Formato de Reunião */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#11161D] font-bold mb-3">
                  2. Formato de Atendimento Preferido
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Videoconferência (Nacional)',
                    'Presencial (São Paulo - Faria Lima)'
                  ].map((format) => (
                    <motion.button
                      key={format}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={() => setMeetingFormat(format)}
                      className={`p-4 text-left text-sm rounded-sm border transition-all flex items-center justify-between ${
                        meetingFormat === format 
                          ? 'border-[#11161D] bg-[#11161D] text-[#F8F7F4]' 
                          : 'border-[#11161D]/15 bg-[#F8F7F4] text-[#11161D] hover:border-[#11161D]/40'
                      }`}
                    >
                      <span className="font-medium">{format}</span>
                      {meetingFormat === format && <CheckCircle2 className="w-4 h-4 text-[#A68246]" />}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Nome / Empresa e Resumo */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#11161D] font-bold mb-2">
                    Seu Nome ou Nome da Empresa
                  </label>
                  <input 
                    type="text" 
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ex: Grupo Empresarial Alfa Ltda."
                    className="w-full bg-[#F8F7F4] border border-[#11161D]/15 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[#11161D] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#11161D] font-bold mb-2">
                    Resumo Breve do Caso (Opcional)
                  </label>
                  <input 
                    type="text" 
                    value={clientMessage}
                    onChange={(e) => setClientMessage(e.target.value)}
                    placeholder="Ex: Reestruturação societária e acordo de sócios"
                    className="w-full bg-[#F8F7F4] border border-[#11161D]/15 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[#11161D] transition-colors"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  whileHover={{ scale: 1.01 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#11161D] text-[#F8F7F4] py-4 rounded-sm text-sm font-medium tracking-wide hover:bg-[#1E293B] transition-all flex items-center justify-center gap-3 shadow-md disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 text-[#A68246] animate-spin" />
                      <span>Processando atendimento...</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-5 h-5 text-[#A68246]" />
                      <span>Iniciar Atendimento no WhatsApp</span>
                    </>
                  )}
                </motion.button>
                <p className="text-[11px] text-[#4A5568] text-center mt-3">
                  🔒 Seus dados e informações são protegidos por sigilo profissional rigoroso (OAB/SP).
                </p>
              </div>

            </form>
          </div>

        </div>
      </section>

      {/* FAQ Interativo */}
      <section id="faq" className="py-24 bg-[#F8F7F4]">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#A68246] font-semibold block mb-2">
              Esclarecimentos
            </span>
            <h2 className="font-serif-editorial text-3xl md:text-5xl font-normal tracking-tight">
              Dúvidas Frequentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-[#FFFFFF] border border-[#11161D]/12 rounded-sm overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none hover:bg-[#EFECE6]/30 transition-colors"
                  >
                    <span className="font-serif-editorial text-xl font-semibold text-[#11161D]">
                      {faq.q}
                    </span>
                    <span className={`w-8 h-8 rounded-full bg-[#EFECE6] flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#11161D] text-[#F8F7F4]' : 'text-[#11161D]'}`}>
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-6 pb-6 text-[#4A5568] text-sm md:text-base leading-relaxed border-t border-[#11161D]/5 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Footer Ético OAB */}
      <footer className="bg-[#11161D] text-[#F8F7F4] pt-20 pb-12 border-t border-[#F8F7F4]/10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F8F7F4]/10">
            
            {/* Col 1 */}
            <div className="md:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#A68246] text-[#11161D] flex items-center justify-center font-serif-editorial text-lg font-bold rounded-sm">
                  V&M
                </div>
                <div>
                  <span className="font-serif-editorial text-xl font-bold tracking-tight block">
                    Valença & Monteiro
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-[#A68246] font-semibold">
                    Advocacia Estratégica • OAB/SP 412.890
                  </span>
                </div>
              </div>
              
              <p className="text-[#F8F7F4]/70 text-sm leading-relaxed max-w-sm">
                Banca de advocacia empresarial de alta complexidade. Atendimento sênior dedicado à proteção integral de negócios e patrimônios familiares.
              </p>

              <div className="space-y-2 text-xs text-[#F8F7F4]/70">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#A68246] shrink-0" />
                  <span>Av. Brigadeiro Faria Lima, 3400 — Itaim Bibi, São Paulo - SP</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#A68246] shrink-0" />
                  <span>Segunda a Sexta das 09h às 19h</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#A68246] shrink-0" />
                  <span>contato@valencamonteiro.adv.br</span>
                </div>
              </div>
            </div>

            {/* Col 2 */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-serif-editorial text-lg font-semibold text-[#A68246]">Áreas de Atuação</h4>
              <ul className="space-y-2.5 text-sm text-[#F8F7F4]/70">
                <li><a href="#areas" className="hover:text-[#F8F7F4] transition-colors">Direito Empresarial & Societário</a></li>
                <li><a href="#areas" className="hover:text-[#F8F7F4] transition-colors">Contratos & Negociações</a></li>
                <li><a href="#areas" className="hover:text-[#F8F7F4] transition-colors">Planejamento Patrimonial & Sucessório</a></li>
                <li><a href="#areas" className="hover:text-[#F8F7F4] transition-colors">Contencioso Cível & Arbitragem</a></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-serif-editorial text-lg font-semibold text-[#A68246]">Compromisso Ético (OAB)</h4>
              <p className="text-xs text-[#F8F7F4]/60 leading-relaxed">
                Em conformidade com o Provimento 205/2021 do Conselho Federal da Ordem dos Advogados do Brasil (OAB), este site possui caráter estritamente informativo e institucional, sendo vedada a captação de clientela ou a mercantilização da advocacia.
              </p>
              <div className="pt-2">
                <span className="inline-block bg-[#1E293B] text-[#A68246] text-xs font-mono px-3 py-1 rounded border border-[#A68246]/30">
                  OAB/SP 412.890 • Sociedade de Advogados
                </span>
              </div>
            </div>

          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#F8F7F4]/50">
            <p>© {new Date().getFullYear()} Valença & Monteiro — Sociedade de Advogados. Todos os direitos reservados.</p>
            <p className="mt-2 sm:mt-0">Desenvolvido com rigor técnico e excelência editorial.</p>
          </div>

        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta%20com%20Valença%20&%20Monteiro."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Atendimento via WhatsApp"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center hover:bg-[#20ba59] transition-colors"
      >
        <MessageSquare className="w-6 h-6 fill-white" />
      </motion.a>

      {/* Consultation Modal */}
      <AnimatePresence>
        {consultationModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#11161D]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FFFFFF] w-full max-w-lg rounded-sm p-8 shadow-2xl border border-[#11161D]/15 relative"
            >
              <button
                onClick={() => setConsultationModalOpen(false)}
                className="absolute top-6 right-6 text-[#11161D] hover:text-[#A68246]"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="space-y-4 mb-6">
                <span className="text-xs uppercase tracking-widest text-[#A68246] font-semibold block">
                  Agendamento Sênior
                </span>
                <h3 className="font-serif-editorial text-2xl md:text-3xl font-bold">
                  Consulta com os Sócios
                </h3>
                <p className="text-[#4A5568] text-sm">
                  Escolha como prefere iniciar seu atendimento personalizado com a banca Valença & Monteiro.
                </p>
              </div>

              <div className="space-y-4">
                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta%20presencial%20na%20Faria%20Lima."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 rounded-sm border border-[#11161D]/15 hover:border-[#11161D] transition-all bg-[#F8F7F4] group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-[#11161D] block group-hover:text-[#A68246]">Atendimento Presencial (São Paulo)</span>
                      <span className="text-xs text-[#4A5568]">Av. Faria Lima, Itaim Bibi — São Paulo/SP</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#11161D] group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.a>

                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href="https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20agendar%20uma%20videoconferência."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 rounded-sm border border-[#11161D]/15 hover:border-[#11161D] transition-all bg-[#F8F7F4] group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-semibold text-[#11161D] block group-hover:text-[#A68246]">Videoconferência (Nacional)</span>
                      <span className="text-xs text-[#4A5568]">Atendimento seguro para todo o Brasil e exterior</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#11161D] group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.a>
              </div>

              <div className="mt-8 pt-4 border-t border-[#11161D]/10 text-center">
                <button
                  onClick={() => setConsultationModalOpen(false)}
                  className="text-xs text-[#4A5568] hover:text-[#11161D] font-medium"
                >
                  Fechar janela
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
