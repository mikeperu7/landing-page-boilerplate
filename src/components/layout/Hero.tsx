import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import FieldWorkCarousel from "./FieldWorkCarousel";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden bg-white scroll-mt-24">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 -skew-x-12 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="flex flex-col space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center self-center lg:self-start bg-brand-blue/10 px-4 py-1.5 rounded-full text-brand-blue text-sm font-bold tracking-tight">
              Soluciones Profesionales & Eficiencia
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark leading-[1.1] tracking-tight">
              Transforma tu <span className="text-brand-blue">Negocio</span> con <span className="text-brand-orange text-shadow-sm">Estrategias Inteligentes</span>.
            </h1>
            
            <p className="text-lg md:text-xl text-brand-slate font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed italic border-l-4 border-brand-green pl-6 py-2">
              "Tu éxito es nuestra prioridad. Ofrecemos soluciones a medida para cada desafío empresarial."
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center lg:justify-start">
              <Link 
                href="#contacto" 
                className="w-full sm:w-auto bg-brand-orange text-white px-8 py-4 rounded-sm font-bold tracking-wide text-lg shadow-xl hover:bg-brand-orange/90 transition-all flex items-center justify-center gap-2 group shadow-brand-orange/20"
              >
                Solicitar Cotización
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                href="#" 
                className="w-full sm:w-auto border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-sm font-bold tracking-wide text-lg hover:bg-brand-blue hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <Download size={20} />
                Descargar Brochure
              </Link>
            </div>
          </div>

          {/* Visual Element / Auto-Slider */}
          <div className="hidden lg:block relative group">
            <FieldWorkCarousel />
            
            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-2xl border-l-8 border-brand-orange z-30 max-w-[200px] transition-transform duration-500 group-hover:-translate-y-2">
              <div className="text-brand-orange font-black text-3xl leading-none">100%</div>
              <div className="text-brand-dark font-bold text-sm uppercase leading-tight mt-1">Satisfacción Garantizada</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
