/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useSpring } from "motion/react";
import React, { useState, useEffect, ReactNode } from "react";
import { 
  Zap, 
  Smartphone, 
  UserX, 
  Target, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  Instagram, 
  ArrowRight, 
  MessageCircle, 
  Calendar,
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  Users
} from "lucide-react";
import { BENEFITS, TESTIMONIALS, COURSE, CONTACT_LINKS } from "./constants";

const Button = ({ 
  children, 
  className = "", 
  variant = "primary", 
  glow = false, 
  pulse = false,
  onClick 
}: { 
  children: ReactNode; 
  className?: string; 
  variant?: "primary" | "secondary" | "outline" | "neon";
  glow?: boolean;
  pulse?: boolean;
  onClick?: () => void;
}) => {
  const variants = {
    primary: "bg-brand-purple text-white hover:bg-opacity-90",
    secondary: "bg-brand-blue text-brand-black font-bold hover:bg-opacity-90",
    outline: "border-2 border-brand-purple text-brand-purple hover:bg-brand-purple hover:text-white",
    neon: "bg-brand-green text-brand-black font-bold hover:shadow-[0_0_20px_rgba(0,255,148,0.6)]"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={pulse ? { scale: [1, 1.05, 1] } : {}}
      transition={pulse ? { repeat: Infinity, duration: 2 } : {}}
      onClick={onClick}
      className={`
        px-8 py-4 rounded-full font-display text-lg transition-all duration-300 flex items-center justify-center gap-2
        ${variants[variant]}
        ${glow ? "shadow-[0_0_15px_rgba(123,47,247,0.5)]" : ""}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string; subtitle?: string; light?: boolean }) => (
  <div className="text-center mb-16 px-4">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`text-4xl md:text-5xl font-bold mb-4 ${light ? "text-white" : "text-white"}`}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 text-lg max-w-2xl mx-auto"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [isStickyVisible, setIsStickyVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsStickyVisible(true);
      } else {
        setIsStickyVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-black selection:bg-brand-purple selection:text-white relative">
      {/* Atmosphere Background */}
      <div className="atmosphere fixed inset-0 z-0 pointer-events-none" />

      {/* Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-brand-purple z-50 origin-left" style={{ scaleX }} />

      {/* Header */}
      <header className="relative z-10 px-6 md:px-16 py-8 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter bg-gradient-to-r from-white to-brand-blue bg-clip-text text-transparent">
          MÉTODO WEBSELLER
        </div>
        <nav className="hidden md:flex gap-8 text-sm text-white/60 font-medium">
          <a href="#problemas" className="hover:text-white transition-colors">Problemas</a>
          <a href="#metodologia" className="hover:text-white transition-colors">Metodologia</a>
          <a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos</a>
          <a href="#garantia" className="hover:text-white transition-colors">Garantia</a>
        </nav>
      </header>

      {/* Sticky Footer (Desktop/Mobile) */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: isStickyVisible ? 0 : 100 }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-brand-black/80 backdrop-blur-2xl border-t border-white/5 px-6 md:px-16 py-4 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <div className="flex gap-6 text-xs text-white/50 font-medium">
          <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green" /> Acesso Imediato</span>
          <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green" /> Sem Experiência</span>
          <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-green" /> 7 Dias de Garantia</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden lg:block font-bold text-sm text-brand-green tracking-wide">
            OFERTA EXCLUSIVA: 60% DE DESCONTO ATÉ MEIA-NOITE
          </div>
          <Button 
            variant="primary" 
            glow 
            pulse 
            className="w-full md:w-auto px-6 py-3 text-sm rounded-xl"
            onClick={() => window.open(CONTACT_LINKS.checkout, "_blank")}
          >
            Quero começar agora <ArrowRight size={16} />
          </Button>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-80px)] flex items-center pt-10 pb-20 overflow-hidden z-10">
        <div className="container mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
            <div className="text-left">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-block px-4 py-1 rounded-full border border-brand-purple/30 bg-brand-purple/10 text-brand-purple font-bold text-xs tracking-widest uppercase mb-6"
              >
                🚀 Método Testado e Validado
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-5xl md:text-7xl font-extrabold mb-8 leading-[1.05] tracking-tighter"
              >
                Aprenda a Criar <span className="text-brand-green text-glow-green">Sites Profissionais</span> e Fechar Clientes Pelo Instagram
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="text-lg md:text-xl text-white/70 mb-10 max-w-xl leading-relaxed"
              >
                O método exato para faturar com criação de sites sem precisar programar uma única linha de código, usando apenas o seu perfil no Instagram.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center gap-6"
              >
                <Button 
                  variant="neon" 
                  className="w-full sm:w-auto px-10 py-5 text-lg rounded-xl btn-shadow-green"
                  onClick={() => window.open(CONTACT_LINKS.checkout, "_blank")}
                >
                  Quero começar agora
                </Button>
                <a 
                  href={CONTACT_LINKS.instagram} 
                  target="_blank" 
                  className="text-white font-bold border-b-2 border-brand-purple pb-1 hover:opacity-80 transition-opacity"
                >
                  Falar no Direct
                </a>
              </motion.div>
            </div>

            <div className="relative">
              {/* Floating Stats */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute -top-10 -left-6 z-20 glass-card p-4 rounded-2xl border-brand-blue/30"
              >
                <div className="flex flex-col">
                  <span className="text-2xl font-black text-brand-blue">+1.2k</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Alunos Ativos</span>
                </div>
              </motion.div>

              {/* Offer Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="glass-card rounded-3xl p-8 md:p-10 border-white/10 relative shadow-2xl"
              >
                <div className="absolute -top-4 right-8 bg-brand-purple text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">
                  Vagas Limitadas
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-4">Acesso Vitalício</p>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-lg text-white/40 line-through font-medium">R$ 497</span>
                  <span className="text-5xl font-black text-white">R$ 197</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {[
                    "Curso Completo (Zero ao Avançado)",
                    "Script de Vendas para Direct",
                    "Templates de Sites Prontos",
                    "Suporte Individual via WhatsApp"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                      <div className="text-brand-green font-bold">✓</div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="h-px bg-white/10 mb-6" />
                <p className="text-[10px] text-center text-white/40 uppercase tracking-widest">Pagamento seguro via Hotmart</p>
              </motion.div>

              {/* Proof Pill */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-10 z-20 bg-white text-brand-black px-5 py-3 rounded-full flex items-center gap-3 shadow-2xl"
              >
                <div className="w-8 h-8 rounded-full bg-brand-purple" />
                <span className="text-xs font-bold">"Fechei meu 1º cliente em 2 semanas!" — Lucas A.</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section id="problemas" className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-16">
          <SectionHeading 
            title="Você se identifica com isso?" 
            subtitle="Muitas pessoas tentam ganhar dinheiro online, mas batem sempre na mesma tecla."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { text: "Não sabe como ganhar dinheiro online", icon: <DollarSign className="text-brand-purple" /> },
              { text: "Já tentou várias coisas e não deu certo", icon: <TrendingUp className="text-brand-blue" /> },
              { text: "Não sabe como conseguir clientes", icon: <Users className="text-brand-green" /> },
              { text: "Vive consumindo conteúdo mas não aplica", icon: <Zap className="text-brand-purple" /> }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl border-white/5 hover:border-brand-purple/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-brand-black flex items-center justify-center mb-6 shadow-lg border border-white/5">
                  {item.icon}
                </div>
                <p className="text-lg font-medium text-white/90">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rest of the sections preserved with updated styling */}
      {/* Solution Section */}
      <section id="metodologia" className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-16">
          <div className="max-w-5xl mx-auto glass-card rounded-[2.5rem] p-8 md:p-16 border-white/5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Existe um caminho <span className="text-brand-blue">mais simples</span></h2>
                  <p className="text-white/60 text-lg mb-8 leading-relaxed">
                    Você não precisa ser um programador ou ter anos de experiência. O mercado de sites é gigante e o Instagram é a melhor ferramenta para encontrar quem precisa do seu serviço.
                  </p>
                  
                  <ul className="space-y-5 mb-10">
                    {[
                      "Crie sites profissionais sem programar",
                      "Use o Instagram como canal de vendas",
                      "Feche clientes direto no Direct",
                      "Receba pagamentos de R$500 a R$2.000 por site"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-4 text-white/90">
                        <CheckCircle2 className="text-brand-green shrink-0" size={24} />
                        <span className="font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-green/10 border border-brand-green/20 text-brand-green font-bold uppercase tracking-wider text-xs">
                    <ShieldCheck size={16} /> Método Testado e Validado
                  </div>
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-square rounded-[2rem] bg-gradient-to-br from-brand-purple/20 to-brand-blue/20 p-px">
                  <div className="w-full h-full bg-brand-black rounded-[calc(2rem-1px)] flex items-center justify-center overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=800&q=80" 
                      alt="Código e Desenvolvimento" 
                      className="w-full h-full object-cover opacity-60"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8 right-8">
                      <div className="glass-card p-5 rounded-2xl border-white/10">
                        <p className="text-brand-green font-black text-2xl tracking-tighter">+ R$ 1.500,00</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Novo projeto fechado via Instagram</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-16">
          <SectionHeading 
            title="Por que este método é para você?" 
            subtitle="Liberdade, praticidade e resultados reais."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BENEFITS.map((benefit, index) => {
              const Icon = { Zap, Smartphone, UserX, Target, Clock, DollarSign }[benefit.icon] || Zap;
              return (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-10 rounded-[2rem] glass-card border-white/5 hover:border-brand-purple/50 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center mb-8 group-hover:bg-brand-purple/20 transition-colors">
                    <Icon className="text-brand-purple" size={28} />
                  </div>
                  <h3 className="text-xl font-bold mb-4 tracking-tight">{benefit.title}</h3>
                  <p className="text-white/50 leading-relaxed text-sm">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-16">
          <SectionHeading 
            title="Como funciona o processo?" 
            subtitle="Apenas 3 passos entre você e seu novo negócio."
          />
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10 hidden md:block" />
              
              <div className="space-y-16">
                {[
                  { title: "Aprenda a criar sites", desc: "Domine as ferramentas visuais que permitem criar sites incríveis sem digitar uma linha de código.", icon: <Zap /> },
                  { title: "Atrai clientes no Instagram", desc: "Configure seu perfil estrategicamente para que os clientes venham até você ou saiba como abordá-los.", icon: <Instagram /> },
                  { title: "Feche vendas", desc: "Use nossos scripts de fechamento para converter interessados em clientes pagantes no Direct.", icon: <DollarSign /> }
                ].map((step, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-start gap-10 relative"
                  >
                    <div className="w-16 h-16 rounded-2xl glass-card border-brand-purple/30 flex items-center justify-center shrink-0 z-10 shadow-xl">
                      <span className="text-brand-purple">{step.icon}</span>
                    </div>
                    <div className="pt-2">
                      <h3 className="text-2xl font-bold mb-4 tracking-tight">{index + 1}. {step.title}</h3>
                      <p className="text-white/50 text-lg leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-16">
          <SectionHeading 
            title="Quem já está tendo resultados" 
            subtitle="Pessoas comuns que decidiram mudar de vida com este método."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-10 rounded-[2rem] border-white/5 flex flex-col h-full"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple font-black">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold tracking-tight">{t.name}</h4>
                    <p className="text-[10px] text-brand-green font-black uppercase tracking-widest">{t.result}</p>
                  </div>
                </div>
                <p className="text-white/70 italic mb-8 flex-grow leading-relaxed">"{t.text}"</p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(s => <Zap key={s} size={14} className="fill-brand-purple text-brand-purple" />)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="glass-card rounded-[3rem] p-12 md:p-20 border-white/10 relative overflow-hidden shadow-2xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Acesso completo por apenas</h2>
                <div className="flex items-center justify-center gap-4 mb-10">
                  <span className="text-2xl text-white/30 line-through font-medium">R$ 497</span>
                  <span className="text-7xl md:text-9xl font-black text-white">R$ {COURSE.price}</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left max-w-md mx-auto mb-12">
                  {[
                    "Curso completo em vídeo",
                    "Acesso vitalício",
                    "Suporte com especialistas",
                    "Scripts de vendas prontos",
                    "Modelos de sites editáveis",
                    "Certificado de conclusão"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-white/80">
                      <CheckCircle2 className="text-brand-green" size={20} />
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  variant="neon" 
                  className="w-full max-w-md mx-auto mb-8 text-xl py-6 rounded-2xl btn-shadow-green"
                  onClick={() => window.open(CONTACT_LINKS.checkout, "_blank")}
                >
                  GARANTIR MINHA VAGA <ChevronRight size={24} />
                </Button>
                
                <div className="flex flex-wrap justify-center gap-8 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-brand-green" /> Acesso imediato</div>
                  <div className="flex items-center gap-2"><Users size={16} className="text-brand-blue" /> Vagas limitadas</div>
                  <div className="flex items-center gap-2"><Clock size={16} className="text-brand-purple" /> 7 dias de garantia</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section id="garantia" className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-16">
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeading 
              title="Você pode continuar do mesmo jeito… ou começar agora" 
              subtitle="A decisão de mudar sua realidade financeira está a um clique de distância."
            />
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Button 
                variant="neon" 
                className="w-full md:w-auto px-10 py-5 btn-shadow-green rounded-xl"
                onClick={() => window.open(CONTACT_LINKS.checkout, "_blank")}
              >
                Começar agora
              </Button>
              <Button 
                variant="secondary" 
                className="w-full md:w-auto px-10 py-5 rounded-xl"
                onClick={() => window.open(CONTACT_LINKS.instagram, "_blank")}
              >
                <MessageCircle size={20} /> Falar no Direct
              </Button>
              <Button 
                variant="outline" 
                className="w-full md:w-auto px-10 py-5 rounded-xl"
                onClick={() => window.open(CONTACT_LINKS.call, "_blank")}
              >
                <Calendar size={20} /> Agendar Reunião
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={CONTACT_LINKS.whatsapp}
        target="_blank"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-24 right-6 md:bottom-10 md:right-10 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl text-white hover:bg-[#20ba5a] transition-colors"
      >
        <MessageCircle size={32} fill="currentColor" />
      </motion.a>

      {/* Footer */}
      <footer className="py-16 border-t border-white/5 text-center text-white/30 text-[10px] font-bold uppercase tracking-widest relative z-10">
        <div className="container mx-auto px-6 md:px-16">
          <p className="mb-6">© 2026 {COURSE.name}. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
