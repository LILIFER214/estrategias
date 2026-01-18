
import React from 'react';
import { REEL_SCRIPTS } from '../constants';
import { PlayCircle, Type, Eye, Send } from 'lucide-react';

const Reels: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="border-b border-gray-200 pb-6">
        <h2 className="text-3xl font-bold">Guiones: Los Primeros 10 Reels</h2>
        <p className="text-gray-500 mt-1">Estrategia de retención y conversión directa.</p>
      </div>

      <div className="grid gap-8">
        {REEL_SCRIPTS.map((script, idx) => (
          <div key={script.id} className="bg-white rounded-2xl border border-gray-200 notion-shadow overflow-hidden group">
            <div className="flex flex-col md:flex-row">
              <div className="p-6 md:w-1/3 bg-gray-50 border-r border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center font-bold text-sm">
                    {script.id}
                  </span>
                  <h3 className="font-bold text-lg leading-tight">{script.title}</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <PlayCircle className="w-4 h-4 text-blue-500 mt-1" />
                    <div>
                      <p className="text-[10px] font-bold uppercase text-gray-400">Visuales Sugeridos</p>
                      <p className="text-xs text-gray-600 leading-normal">{script.visuals}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 md:w-2/3 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2 text-red-500">
                    <Type className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Hook (0-3 seg)</span>
                  </div>
                  <p className="text-lg font-bold text-gray-900 leading-snug">"{script.hook}"</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2 text-blue-500">
                    <Eye className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Cuerpo (Aportar Valor)</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed italic border-l-2 border-gray-100 pl-4">{script.body}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2 text-green-500">
                    <Send className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">CTA (Llamado a la Acción)</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-800">{script.cta}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reels;
