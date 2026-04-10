import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Target, 
  Award, 
  TrendingUp, 
  PlayCircle, 
  Camera, 
  ChefHat, 
  Smartphone, 
  Handshake,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Building2,
  MessageCircle,
  X,
  ChevronDown,
  ChevronUp,
  Instagram
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const App = () => {
  const [activeForm, setActiveForm] = useState<'patrocinio' | 'aluguel'>('patrocinio');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleWhatsApp = (type: 'patrocinio' | 'aluguel', formData: any) => {
    const phone = '5573988054770';
    let message = `Olá Cristina! `;
    if (type === 'patrocinio') {
      message += `Tenho interesse no CT de treinamento para patrocinar.\n\n`;
    } else {
      message += `Tenho interesse em alugar o CT de Treinamento.\n\n`;
    }
    message += `*Nome:* ${formData.nome}\n`;
    message += `*WhatsApp:* ${formData.whatsapp}\n`;
    message += `*E-mail:* ${formData.email}\n`;
    message += `*Empresa:* ${formData.empresa}\n`;
    
    if (type === 'aluguel') {
      message += `*Pessoas:* ${formData.pessoas}\n`;
      message += `*Objetivo:* ${formData.objetivo}\n`;
    }

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
  };
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cores do Projeto
  const colors = {
    red: '#D32F2F',
    green: '#2E7D32',
    yellow: '#FBC02D',
    dark: '#1A1A1A',
    bg: '#0f0f0f'
  };

  return (
    <div className="min-h-screen text-white font-['DM_Sans'] selection:bg-[#D32F2F] selection:text-white" style={{ backgroundColor: colors.bg }}>
      
      {/* Google Fonts Import */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Shrikhand&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@400;500;700&display=swap');
          .font-shrikhand { font-family: 'Shrikhand', cursive; }
          .font-playfair { font-family: 'Playfair Display', serif; }
          .glass-panel { 
            background: rgba(255, 255, 255, 0.08);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
          .gradient-text {
            background: linear-gradient(to right, #ffffff, #FBC02D);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          html { scroll-behavior: smooth; }
        `}
      </style>

      {/* Header */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4 bg-black/90 backdrop-blur-md border-b border-white/5' : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.a 
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-12"
          >
            <img src="/assets/LOGO.png" alt="Pizza em Casa" className="h-full object-contain" />
          </motion.a>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#projeto" className="hover:text-[#FBC02D] transition">O Projeto</a>
            <a href="#chefs" className="hover:text-[#FBC02D] transition">Os Chefs</a>
            <a href="#metricas" className="hover:text-[#FBC02D] transition">Métricas</a>
            <a href="#cotas" className="hover:text-[#FBC02D] transition">Patrocínio</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0a0a0a]">
        {/* Decorative Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#D32F2F]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#FBC02D]/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(211,47,47,0.08),transparent)]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block px-4 py-1 rounded-full border border-white/20 text-[10px] md:text-xs font-bold mb-4 lg:mb-6 tracking-widest text-[#FBC02D] uppercase"
              >
                Inovação & Técnica Italiana
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-6xl lg:text-7xl font-shrikhand mb-4 lg:mb-6 gradient-text leading-tight"
              >
                Centro de Treinamento <br/> Pizza em Casa
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl lg:text-2xl font-playfair italic text-white/80 max-w-3xl mx-auto lg:mx-0 mb-8 lg:mb-12"
              >
                "Da nossa casa para a sua casa: o polo regional de capacitação e inovação no Universo da Pizza."
              </motion.p>

              {/* Image for Mobile - Below Subtitle */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="lg:hidden -mx-6 mb-8 relative"
              >
                <img 
                  src="/assets/Imagem1.jpg" 
                  alt="Centro de Treinamento" 
                  className="w-full h-auto block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 lg:gap-6"
              >
                <button 
                  onClick={() => {
                    setActiveForm('patrocinio');
                    document.getElementById('formularios')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-[#D32F2F] px-6 lg:px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#b71c1c] transition group shadow-xl shadow-red-900/40 text-sm"
                >
                  Seja um Patrocinador <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
                </button>
                <button 
                  onClick={() => {
                    setActiveForm('aluguel');
                    document.getElementById('formularios')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="glass-panel px-6 lg:px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-white/10 transition border border-white/20 text-sm"
                >
                  Agende o espaço <Calendar size={18} />
                </button>
              </motion.div>
            </div>

            {/* Image for Desktop */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="hidden lg:block lg:w-1/2 relative group"
            >
              <div className="relative rounded-[40px] overflow-hidden shadow-2xl border border-white/10 bg-black/20">
                <img 
                  src="/assets/Imagem1.jpg" 
                  alt="Centro de Treinamento" 
                  className="w-full h-auto block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent lg:bg-gradient-to-l lg:from-black/60 lg:via-transparent lg:to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* O Projeto e Vídeo 3D */}
      <section id="projeto" className="py-32 bg-gradient-to-b from-[#0a0a0a] to-[#0f0f0f] relative overflow-hidden">
        <div className="absolute top-1/2 right-[-10%] w-[40%] h-[40%] bg-[#D32F2F]/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-playfair font-bold leading-tight">
                  Apresentação do <br/>
                  <span className="text-[#D32F2F] font-shrikhand">Projeto</span>
                </h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  O Centro de Treinamento Pizza em Casa é um espaço criado para formação profissional, workshops gastronômicos, cursos de pizzaria, palestras e produção de conteúdo culinário. O objetivo é transformar o espaço em um polo regional de capacitação e inovação no Universo da pizza.
                </p>
              </div>

              <div className="space-y-6 pt-4">
                <h3 className="text-2xl font-bold text-[#FBC02D]">Sobre a Pizza em Casa</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3 glass-panel p-6 rounded-2xl border-l-4 border-[#D32F2F]">
                    <h4 className="font-bold text-xl">Unidade Itabuna</h4>
                    <ul className="text-sm text-gray-400 space-y-2">
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#D32F2F]" /> 15 anos de mercado</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#D32F2F]" /> 5.000 pizzas/mês (média)</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#D32F2F]" /> 19 colaboradores diretos</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#D32F2F]" /> 11 motoboys (finais de semana)</li>
                    </ul>
                  </div>
                  <div className="space-y-3 glass-panel p-6 rounded-2xl border-l-4 border-[#2E7D32]">
                    <h4 className="font-bold text-xl">Unidade Ilhéus</h4>
                    <ul className="text-sm text-gray-400 space-y-2">
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#2E7D32]" /> 4 anos de funcionamento</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#2E7D32]" /> 2.000 pizzas/mês (média)</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#2E7D32]" /> 9 colaboradores diretos</li>
                      <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#2E7D32]" /> 5 motoboys</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-video bg-zinc-900 relative">
                <video 
                  src="/assets/VIDEO 3D ESPAÇO.mp4" 
                  className="w-full h-full object-cover"
                  controls
                  poster="/assets/CT 3D 01.png"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Galeria de Fotos 3D */}
      <section className="py-20 lg:py-32 relative bg-[#0f0f0f]">
        <div className="absolute bottom-0 left-[-5%] w-[30%] h-[30%] bg-[#FBC02D]/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="container mx-auto px-6">
          <div className="mb-12 lg:mb-16 text-center">
            <h2 className="text-3xl lg:text-4xl font-shrikhand gradient-text mb-4">Projeto Arquitetônico</h2>
            <p className="text-gray-400 font-playfair italic">Visualização 3D do nosso novo espaço</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setSelectedImage('/assets/CT 3D 01.png')}
              className="lg:col-span-8 aspect-video lg:aspect-auto rounded-2xl lg:rounded-3xl overflow-hidden border border-white/10 shadow-2xl cursor-pointer group"
            >
               <img 
                src="/assets/CT 3D 01.png" 
                alt="Projeto 3D Principal" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
               />
            </motion.div>
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4 lg:gap-8">
              {[2, 3].map((n) => (
                <motion.div 
                  key={n}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: n * 0.1 }}
                  onClick={() => setSelectedImage(`/assets/CT 3D 0${n}.png`)}
                  className="aspect-square lg:aspect-video rounded-2xl lg:rounded-3xl overflow-hidden border border-white/10 shadow-xl cursor-pointer group"
                >
                  <img 
                    src={`/assets/CT 3D 0${n}.png`} 
                    alt={`Projeto 3D 0${n}`} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Conteúdo das Aulas */}
      <section className="py-32 bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#D32F2F]/30 to-transparent" />
        <div className="container mx-auto px-6">
          <div className="glass-panel p-12 rounded-[50px] border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <ChefHat size={200} />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl font-shrikhand text-[#D32F2F] mb-12">Conteúdo das Aulas</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  "Pizza Clássica",
                  "Pizza Napolitana",
                  "Pizza Contemporânea",
                  "Tendências de Mercado",
                  "Pizza POP",
                  "Calzone"
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-[#D32F2F]/10 flex items-center justify-center group-hover:bg-[#D32F2F] transition-colors">
                      <ChefHat size={24} className="text-[#D32F2F] group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-xl font-bold text-gray-200">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Os Chefs */}
      <section id="chefs" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-[#D32F2F]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-5xl font-shrikhand gradient-text mb-4">Liderança Técnica</h2>
          <p className="text-xl text-gray-400 font-playfair italic">Experiência internacional e tradição regional.</p>
        </div>
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16">
          {/* Chef Cristina */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-10 rounded-[40px] text-center space-y-6 relative group"
          >
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
              <div className="w-40 h-40 rounded-full border-4 border-[#D32F2F] overflow-hidden shadow-2xl bg-zinc-800">
                <img 
                  src="/assets/CRISTINA.jpg" 
                  alt="Chef Cristina Maia" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            </div>
            <div className="pt-24">
              <h3 className="text-3xl font-bold mb-2">Chef Cristina Maia</h3>
              <p className="text-[#FBC02D] font-bold text-sm uppercase tracking-widest mb-6">Fundadora | Lady Chef Federação Italiana</p>
              <p className="text-gray-400 leading-relaxed">
                Com 15 anos de mercado em Itabuna, Cristina é a alma técnica que desenvolveu as massas únicas que conquistaram o Sul da Bahia. Especialista em gestão operacional de pizzarias.
              </p>
            </div>
          </motion.div>
          {/* Chef Franklin */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-10 rounded-[40px] text-center space-y-6 relative group"
          >
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
              <div className="w-40 h-40 rounded-full border-4 border-[#D32F2F] overflow-hidden shadow-2xl bg-zinc-800">
                <img 
                  src="/assets/FRANKLIN.jpg" 
                  alt="Chef Franklin Maia" 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            </div>
            <div className="pt-24">
              <h3 className="text-3xl font-bold mb-2">Chef Franklin Maia</h3>
              <p className="text-[#FBC02D] font-bold text-sm uppercase tracking-widest mb-6">Sócio Ilhéus | Scuola Italiana de Pizzaioli</p>
              <p className="text-gray-400 leading-relaxed">
                Secretário da Federação Italiana na Bahia e Professor na Academia FIC Brasile. Formação internacional aplicada ao paladar regional, trazendo técnicas de fermentação natural e clássicos italianos.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Autoridade Digital */}
      <section id="metricas" className="py-32 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FBC02D]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-10">
              <h2 className="text-5xl font-shrikhand text-[#D32F2F] leading-tight">Autoridade Digital <br/> em Escala</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { val: "+619k", label: "Visualizações Mensais" },
                  { val: "109k", label: "Contas Alcançadas" },
                  { val: "36k", label: "Seguidores Reais" },
                  { val: "7.000", label: "Embalagens/Mês" }
                ].map((stat, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -5 }}
                    className="glass-panel p-8 rounded-3xl border border-white/10"
                  >
                    <p className="text-4xl font-bold text-[#FBC02D] mb-2">{stat.val}</p>
                    <p className="text-xs text-gray-400 uppercase tracking-[0.2em] font-bold">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:gap-8">
               <div className="space-y-4">
                 <div className="relative group">
                   <motion.div 
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedImage('/assets/insta itabuna.png')}
                    className="rounded-2xl lg:rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[9/16] cursor-pointer"
                   >
                     <img 
                      src="/assets/insta itabuna.png" 
                      alt="Instagram Itabuna" 
                      className="w-full h-full object-contain bg-zinc-900"
                     />
                     <motion.div 
                      initial={{ x: 10, y: 10, opacity: 0 }}
                      whileInView={{ x: 0, y: 0, opacity: 1 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImage('/assets/rl itabuna.jpg');
                      }}
                      className="absolute bottom-2 right-2 lg:bottom-4 lg:right-4 w-1/2 rounded-lg lg:rounded-xl overflow-hidden border border-[#D32F2F] shadow-2xl cursor-pointer"
                     >
                       <img src="/assets/rl itabuna.jpg" alt="RL Itabuna" className="w-full h-full object-cover" />
                     </motion.div>
                   </motion.div>
                   <a 
                    href="https://www.instagram.com/pizzaemcasaitabuna/" 
                    target="_blank" 
                    className="flex items-center gap-1 lg:gap-2 mt-2 lg:mt-4 text-[#FBC02D] font-bold hover:underline text-[10px] lg:text-sm"
                   >
                     <Instagram size={14} /> @pizzaemcasaitabuna
                   </a>
                 </div>
               </div>

               <div className="space-y-4">
                 <div className="relative group">
                   <motion.div 
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedImage('/assets/insta ilheus.png')}
                    className="rounded-2xl lg:rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[9/16] cursor-pointer"
                   >
                     <img 
                      src="/assets/insta ilheus.png" 
                      alt="Instagram Ilhéus" 
                      className="w-full h-full object-contain bg-zinc-900"
                     />
                     <motion.div 
                      initial={{ x: -10, y: 10, opacity: 0 }}
                      whileInView={{ x: 0, y: 0, opacity: 1 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedImage('/assets/rl ilheus.jpg');
                      }}
                      className="absolute bottom-2 left-2 lg:bottom-4 lg:left-4 w-1/2 rounded-lg lg:rounded-xl overflow-hidden border border-[#2E7D32] shadow-2xl cursor-pointer"
                     >
                       <img src="/assets/rl ilheus.jpg" alt="RL Ilhéus" className="w-full h-full object-cover" />
                     </motion.div>
                   </motion.div>
                   <a 
                    href="https://www.instagram.com/pizzaemcasailheus/" 
                    target="_blank" 
                    className="flex items-center gap-1 lg:gap-2 mt-2 lg:mt-4 text-[#FBC02D] font-bold hover:underline text-[10px] lg:text-sm"
                   >
                     <Instagram size={14} /> @pizzaemcasailheus
                   </a>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cotas de Patrocínio */}
      <section id="cotas" className="py-32 bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(251,192,45,0.05),transparent)]" />
        <div className="container mx-auto px-6 text-center mb-20">
          <h2 className="text-5xl font-shrikhand gradient-text mb-4">Planos de Parceria</h2>
          <p className="text-xl text-gray-400">Escolha o nível de exposição ideal para a sua marca.</p>
        </div>
        <div className="container mx-auto px-6 grid lg:grid-cols-3 gap-10">
          {/* Bronze */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-panel p-10 rounded-[40px] border-b-8 border-orange-700/50 flex flex-col"
          >
            <h3 className="text-2xl font-bold mb-2">Cota Bronze</h3>
            <p className="text-4xl font-bold text-[#FBC02D] mb-8">R$ 5.000 <span className="text-sm font-normal text-gray-400">/ano</span></p>
            <ul className="space-y-5 mb-10 flex-grow">
              {[
                "Painel de Parceiros no CT",
                "Logomarca na Fachada",
                "Menção em 01 Workshop",
                "Acesso ao Banco de Imagens"
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-gray-300">
                  <CheckCircle2 size={20} className="shrink-0 text-[#2E7D32]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="#formularios" className="w-full py-4 rounded-2xl border border-white/20 font-bold text-center hover:bg-white/5 transition">Solicitar Proposta</a>
          </motion.div>
          {/* Ouro */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-panel p-10 rounded-[40px] border-4 border-[#D32F2F] scale-105 relative shadow-2xl shadow-red-900/20 flex flex-col"
          >
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#D32F2F] text-xs font-bold px-6 py-2 rounded-full uppercase tracking-widest">Mais Exclusiva</div>
            <h3 className="text-2xl font-bold mb-2">Cota Ouro (Master)</h3>
            <p className="text-4xl font-bold text-[#FBC02D] mb-8">R$ 25.000 <span className="text-sm font-normal text-gray-400">/ano</span></p>
            <ul className="space-y-5 mb-10 flex-grow">
              <li className="flex gap-3 text-white font-bold">
                <CheckCircle2 size={20} className="shrink-0 text-[#FBC02D]" />
                <span>Logo em 7.000 embalagens/mês</span>
              </li>
              {[
                "Logomarca Master na Fachada",
                "03 Workshops Exclusivos",
                "Inserção em todos os Vídeos",
                "Demonstração prática nos Eventos",
                "Exclusividade no Segmento"
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-gray-300">
                  <CheckCircle2 size={20} className="shrink-0 text-[#2E7D32]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="#formularios" className="w-full py-4 rounded-2xl bg-[#D32F2F] font-bold text-center hover:bg-[#b71c1c] transition shadow-lg shadow-red-900/20">Garantir Exclusividade</a>
          </motion.div>
          {/* Prata */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-panel p-10 rounded-[40px] border-b-8 border-gray-400/50 flex flex-col"
          >
            <h3 className="text-2xl font-bold mb-2">Cota Prata</h3>
            <p className="text-4xl font-bold text-[#FBC02D] mb-8">R$ 10.000 <span className="text-sm font-normal text-gray-400">/ano</span></p>
            <ul className="space-y-5 mb-10 flex-grow">
              {[
                "Utilização de produtos em aulas",
                "Logomarca no Painel Interno",
                "Presença na Fachada",
                "01 Workshop Exclusivo",
                "Postagens em Collab"
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-gray-300">
                  <CheckCircle2 size={20} className="shrink-0 text-[#2E7D32]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="#formularios" className="w-full py-4 rounded-2xl border border-white/20 font-bold text-center hover:bg-white/5 transition">Solicitar Proposta</a>
          </motion.div>
        </div>
      </section>

      {/* Vantagens para Patrocinadores */}
      <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-[#D32F2F]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-shrikhand gradient-text mb-4">Vantagens para Patrocinadores</h2>
            <p className="text-xl text-gray-400 font-playfair italic">Por que Investir?</p>
          </div>
          <div className="space-y-4">
            {[
              {
                title: "1. Exposição de Marca em Escala Regional",
                content: "Com mais de 619 mil visualizações mensais e 109 mil contas alcançadas, a Pizza em Casa oferece ao patrocinador visibilidade consistente e recorrente no sul da Bahia, abrangendo as cidades de Itabuna e Ilhéus e seu entorno. A marca do parceiro é inserida em conteúdos que já possuem audiência consolidada e engajada."
              },
              {
                title: "2. Acesso a Público Novo e Qualificado",
                content: "Entre 58% e 69% das visualizações mensais vêm de pessoas que ainda não seguem os perfis, o que indica expansão contínua de audiência. O patrocinador beneficia deste alcance orgânico e pago para apresentar a sua marca a novos consumidores da região."
              },
              {
                title: "3. Associação com Marca de Prestígio e Credibilidade",
                content: "A Pizza em Casa é referência gastronómica regional com 15 anos de história, chefs formados pela Scuola Italiana de Pizzaioli e membros da Federação Italiana. Associar-se a esta marca transmite qualidade, tradição e seriedade ao público consumidor."
              },
              {
                title: "4. Presença em Conteúdo Gastronómico de Alto Impacto",
                content: "Os perfis produzem conteúdo profissional em vídeo (Reels e Stories) com alta taxa de visualização. O patrocinador terá a sua marca inserida em vídeos de preparo, workshops e eventos ao vivo, formato com altíssimo envolvimento no Instagram."
              },
              {
                title: "5. Visibilidade nas Embalagens – 7.000 unidades por mês",
                content: "Além da presença digital, a Cota Ouro inclui logomarca nas embalagens das duas unidades, totalizando 7.000 embalagens por mês. Esta mídia física garante contacto direto com o consumidor final no momento do consumo."
              },
              {
                title: "6. Crescimento Acelerado – Momentum Ideal para Entrada",
                content: "A unidade de Ilhéus registou um crescimento de +24,3% nas contas alcançadas no período analisado, sinalizando um momento de expansão. Entrar agora como patrocinador significa crescer junto com a marca, capturando o valor da parceria desde o início da trajetória ascendente."
              }
            ].map((item, i) => (
              <div key={i} className="glass-panel rounded-2xl border border-white/10 overflow-hidden">
                <button 
                  onClick={() => setOpenAccordion(openAccordion === i ? null : i)}
                  className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-white/5 transition"
                >
                  <span className="font-bold text-lg">{item.title}</span>
                  {openAccordion === i ? <ChevronUp size={20} className="text-[#FBC02D]" /> : <ChevronDown size={20} className="text-gray-500" />}
                </button>
                <AnimatePresence>
                  {openAccordion === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-6 text-gray-400 leading-relaxed"
                    >
                      {item.content}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulários */}
      <section id="formularios" className="py-32 relative">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-shrikhand gradient-text mb-4">Vamos Conversar?</h2>
            <p className="text-gray-400">Preencha o formulário abaixo e nossa equipe entrará em contato.</p>
          </div>

          <div className="flex justify-center mb-12 gap-3 p-2 glass-panel rounded-3xl w-fit mx-auto">
            <button 
              onClick={() => setActiveForm('patrocinio')}
              className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 ${activeForm === 'patrocinio' ? 'bg-[#D32F2F] shadow-xl scale-105' : 'hover:bg-white/5 text-gray-400'}`}
            >
              Quero Patrocinar
            </button>
            <button 
              onClick={() => setActiveForm('aluguel')}
              className={`px-8 py-4 rounded-2xl font-bold transition-all duration-300 ${activeForm === 'aluguel' ? 'bg-[#D32F2F] shadow-xl scale-105' : 'hover:bg-white/5 text-gray-400'}`}
            >
              Alugar Espaço
            </button>
          </div>

          <motion.div 
            key={activeForm}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-10 md:p-16 rounded-[50px] border border-white/10 shadow-2xl relative overflow-hidden"
          >
             <div className="absolute -top-10 -right-10 p-8 opacity-5 pointer-events-none">
                {activeForm === 'patrocinio' ? <Target size={300} /> : <Calendar size={300} />}
             </div>

             <div className="relative z-10">
               <h3 className="text-3xl font-bold mb-10">
                 {activeForm === 'patrocinio' ? 'Proposta de Patrocínio Master' : 'Reserva para Eventos & Workshops'}
               </h3>

               <form 
                  className="grid md:grid-cols-2 gap-8" 
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.currentTarget);
                    const data = {
                      nome: formData.get('nome'),
                      whatsapp: formData.get('whatsapp'),
                      email: formData.get('email'),
                      empresa: formData.get('empresa'),
                      pessoas: formData.get('pessoas'),
                      objetivo: formData.get('objetivo')
                    };
                    handleWhatsApp(activeForm, data);
                  }}
                >
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Nome Completo</label>
                    <input name="nome" type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#FBC02D] focus:bg-white/10 outline-none transition" placeholder="Ex: João Silva" required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">WhatsApp</label>
                    <input name="whatsapp" type="tel" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#FBC02D] focus:bg-white/10 outline-none transition" placeholder="(73) 99999-9999" required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">E-mail Corporativo</label>
                    <input name="email" type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#FBC02D] focus:bg-white/10 outline-none transition" placeholder="joao@empresa.com" required />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Empresa / Instituição</label>
                    <input name="empresa" type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#FBC02D] focus:bg-white/10 outline-none transition" placeholder="Nome da sua marca" required />
                  </div>

                  {activeForm === 'aluguel' && (
                    <>
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Nº de Pessoas Estimado</label>
                        <input name="pessoas" type="number" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#FBC02D] focus:bg-white/10 outline-none transition" placeholder="Ex: 25" required />
                      </div>
                      <div className="space-y-3 md:col-span-2">
                        <label className="text-xs font-bold uppercase text-gray-400 tracking-widest">Objetivo do Evento</label>
                        <textarea name="objetivo" rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#FBC02D] focus:bg-white/10 outline-none transition resize-none" placeholder="Conte-nos sobre o seu projeto, workshop ou evento corporativo..."></textarea>
                      </div>
                    </>
                  )}

                  <div className="md:col-span-2 pt-6">
                    <button className="w-full bg-[#2E7D32] py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#1b5e20] transition shadow-xl shadow-green-900/30 text-lg">
                      <MessageCircle size={24} /> Enviar Solicitação para a Equipe
                    </button>
                    <p className="text-center text-xs text-gray-500 mt-6">
                      Ao enviar, você concorda com nossa política de privacidade e termos de uso.
                    </p>
                  </div>
               </form>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-black">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16 items-center mb-16">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-shrikhand text-[#D32F2F] mb-4">Pizza em Casa</h2>
              <p className="text-gray-500 font-playfair italic">"Da Nossa casa para a sua!"</p>
            </div>
            <div className="flex justify-center gap-8">
              <a href="#" className="bg-white/5 p-4 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition"><Building2 /></a>
              <a href="#" className="bg-white/5 p-4 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition"><Award /></a>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-gray-400 mb-2">Ilhéus & Itabuna, Bahia</p>
              <p className="text-xs text-gray-600">© 2026 Pizza em Casa. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 lg:-top-12 lg:-right-12 z-[110] bg-black/50 backdrop-blur-md p-3 rounded-full border border-white/20 text-white hover:bg-black/70 transition-all shadow-2xl"
                aria-label="Fechar"
              >
                <X size={28} />
              </button>
              <img 
                src={selectedImage} 
                alt="Visualização Ampliada" 
                className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-xl"
            onClick={() => setShowVideo(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowVideo(false)}
                className="absolute top-4 right-4 z-[110] bg-black/50 backdrop-blur-md p-3 rounded-full border border-white/20 text-white hover:bg-black/70 transition-all shadow-2xl"
                aria-label="Fechar"
              >
                <X size={28} />
              </button>
              <div className="w-full h-full flex items-center justify-center">
                {/* Aqui entraria o vídeo real */}
                <div className="text-center space-y-4">
                  <PlayCircle size={80} className="mx-auto text-[#D32F2F] opacity-50" />
                  <p className="text-xl font-shrikhand">Vídeo 3D do Ambiente</p>
                  <p className="text-gray-500">O vídeo será carregado de /public/assets/videos/ambiente-3d.mp4</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
