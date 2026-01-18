
import React from 'react';
import { AI_TOOLKIT } from '../constants';
import { Wrench, DollarSign, Zap } from 'lucide-react';

const AITools: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Stack de IA Naolor</h2>
          <p className="text-gray-500 mt-1">Herramientas para ahorrar tiempo y dinero.</p>
        </div>
        <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center border border-yellow-100">
          <Zap className="w-6 h-6" />
        </div>
      </div>

      <div className="grid gap-4">
        {AI_TOOLKIT.map((tool, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 notion-shadow flex items-start gap-6 hover:border-black/10 transition-colors">
            <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Wrench className="w-5 h-5 text-gray-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-lg">{tool.name}</h3>
                <div className="flex items-center gap-1 text-xs font-bold text-gray-400">
                  <DollarSign className="w-3 h-3" />
                  {tool.cost}
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{tool.use}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-8 bg-black text-white rounded-3xl text-center space-y-4">
        <h3 className="text-2xl font-bold">La IA no es el objetivo, es el motor.</h3>
        <p className="text-white/60 text-sm max-w-lg mx-auto leading-relaxed">
          En Naolor usamos estas herramientas para que el equipo humano se centre en lo que importa: 
          la dirección creativa y la relación con el cliente.
        </p>
      </div>
    </div>
  );
};

export default AITools;
