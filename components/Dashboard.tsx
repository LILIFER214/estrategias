
import React from 'react';
import { STRATEGY_PILLARS, FREQUENCY } from '../constants';
import { CheckCircle2, TrendingUp, Users, Clock } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section>
        <div className="flex items-center gap-2 text-gray-500 mb-2">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-semibold uppercase tracking-wider">Estrategia Naolor</span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Estrategia & Propósito</h1>
        <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
          Impulsamos marcas en España (🇪🇸) y Emiratos (🇦🇪) a través de datos y una IA aplicada con sentido humano. No buscamos la perfección estética, buscamos la <span className="text-black font-semibold">utilidad constante</span>.
        </p>
      </section>

      <div className="grid md:grid-cols-3 gap-6">
        {STRATEGY_PILLARS.map((pillar, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 notion-shadow hover:border-black/10 transition-colors">
            <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-black mb-4">
              {pillar.icon}
            </div>
            <h3 className="font-bold text-lg mb-2 text-gray-900">{pillar.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{pillar.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 notion-shadow">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900">
            <Clock className="w-5 h-5" />
            Frecuencia Ideal (Semanas 1-4)
          </h3>
          <ul className="space-y-4">
            {Object.entries(FREQUENCY).map(([key, value]) => (
              <li key={key} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold capitalize text-gray-900">{key}: </span>
                  <span className="text-gray-600">{value}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-black text-white p-8 rounded-2xl notion-shadow relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-4">Esencia de Marca</h3>
            <div className="space-y-4">
              <div className="p-3 bg-white/10 rounded-lg border border-white/10 backdrop-blur-sm">
                <p className="text-sm font-medium">Clara & Útil</p>
                <p className="text-xs text-white/60">Menos "hype", más resultados tangibles.</p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg border border-white/10 backdrop-blur-sm">
                <p className="text-sm font-medium">Humana & Constante</p>
                <p className="text-xs text-white/60">Mostramos los procesos detrás de los datos.</p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg border border-white/10 backdrop-blur-sm">
                <p className="text-sm font-medium">Global (ES/UAE)</p>
                <p className="text-xs text-white/60">Multiculturalidad nativa en la ejecución.</p>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-8 opacity-20">
            <Users className="w-32 h-32" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
