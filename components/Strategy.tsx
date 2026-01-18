
import React from 'react';
import { Target, Users, MapPin, Award, Zap } from 'lucide-react';

const Strategy: React.FC = () => {
  const tactics = [
    {
      title: "Networking 2.0 (LinkedIn + AI)",
      desc: "Usa herramientas de IA para filtrar decisores en ES y UAE. No hagas SPAM, interactúa genuinamente con sus últimos posts antes de contactar.",
      icon: <Users className="w-5 h-5" />
    },
    {
      title: "Lead Magnet de Especialización",
      desc: "Crea una guía: 'Marketing Digital para expansión ES-UAE'. Ofrece valor real que solo alguien con tu experiencia podría dar.",
      icon: <Zap className="w-5 h-5" />
    },
    {
      title: "Auditorías de CRO 'Sorpresa'",
      desc: "Graba un video de 5 min (Loom) analizando el checkout o la web de un cliente ideal y mándaselo por DM. Es la mejor forma de demostrar utilidad.",
      icon: <Target className="w-5 h-5" />
    }
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section>
        <h2 className="text-3xl font-bold mb-2 text-gray-900">Conseguir Primeros Clientes</h2>
        <p className="text-gray-500">Plan de acción para arrancar la maquinaria de ventas de Naolor.</p>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        {tactics.map((tactic, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl border border-gray-200 notion-shadow hover:-translate-y-1 transition-transform">
            <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mb-6">
              {tactic.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">{tactic.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{tactic.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden notion-shadow">
        <div className="bg-gray-50 p-6 border-b border-gray-100 flex items-center gap-3">
          <MapPin className="w-5 h-5 text-gray-400" />
          <h3 className="font-bold text-gray-900">Segmentación por Mercado</h3>
        </div>
        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <div className="p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🇪🇸</span>
              <h4 className="font-bold text-lg text-gray-900">España</h4>
            </div>
            <p className="text-sm text-gray-600 mb-4 italic">"Optimización y Cercanía"</p>
            <ul className="space-y-3">
              <li className="text-sm flex gap-2 text-gray-800"><Award className="w-4 h-4 text-green-500 flex-shrink-0" /> Foco en ahorro de costes mediante IA.</li>
              <li className="text-sm flex gap-2 text-gray-800"><Award className="w-4 h-4 text-green-500 flex-shrink-0" /> Contenido UGC muy natural y humano.</li>
              <li className="text-sm flex gap-2 text-gray-800"><Award className="w-4 h-4 text-green-500 flex-shrink-0" /> Estrategia de Media CRO intensa.</li>
            </ul>
          </div>
          <div className="p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🇦🇪</span>
              <h4 className="font-bold text-lg text-gray-900">Emiratos Árabes</h4>
            </div>
            <p className="text-sm text-gray-600 mb-4 italic">"Velocidad y Exclusividad"</p>
            <ul className="space-y-3">
              <li className="text-sm flex gap-2 text-gray-800"><Award className="w-4 h-4 text-green-500 flex-shrink-0" /> Foco en tecnología punta y analítica.</li>
              <li className="text-sm flex gap-2 text-gray-800"><Award className="w-4 h-4 text-green-500 flex-shrink-0" /> Creatividades de alto impacto visual.</li>
              <li className="text-sm flex gap-2 text-gray-800"><Award className="w-4 h-4 text-green-500 flex-shrink-0" /> Lead Gen en LinkedIn y Meta Ads Premium.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Strategy;
