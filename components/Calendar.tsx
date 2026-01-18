
import React, { useState } from 'react';
import { CONTENT_CALENDAR } from '../constants';
import { ContentItem } from '../types';
import { 
  Calendar as CalendarIcon, 
  Tag, 
  Info, 
  X, 
  ChevronRight, 
  CheckCircle, 
  MessageSquare,
  Zap,
  Target
} from 'lucide-react';

const Calendar: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<ContentItem | null>(null);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 md:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold">Calendario de 30 Días</h2>
          <p className="text-gray-500 mt-1">Toca cualquier día para ver el guión y los pasos clave.</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold overflow-x-auto pb-2 md:pb-0">
          <span className="flex items-center gap-1.5 px-2 py-1 bg-blue-50 text-blue-600 rounded flex-shrink-0">
            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" /> Reel
          </span>
          <span className="flex items-center gap-1.5 px-2 py-1 bg-purple-50 text-purple-600 rounded flex-shrink-0">
            <div className="w-1.5 h-1.5 bg-purple-600 rounded-full" /> Carousel
          </span>
          <span className="flex items-center gap-1.5 px-2 py-1 bg-orange-50 text-orange-600 rounded flex-shrink-0">
            <div className="w-1.5 h-1.5 bg-orange-600 rounded-full" /> Post
          </span>
          <span className="flex items-center gap-1.5 px-2 py-1 bg-gray-50 text-gray-600 rounded flex-shrink-0">
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" /> Story
          </span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="hidden lg:grid grid-cols-5 border-b border-gray-100">
          {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'].map(day => (
            <div key={day} className="px-4 py-3 bg-gray-50 text-[10px] font-bold uppercase tracking-widest text-gray-400 border-r border-gray-100 last:border-0">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {CONTENT_CALENDAR.map((item) => (
            <button 
              key={item.day} 
              onClick={() => setSelectedDay(item)}
              className={`p-4 border-r border-b border-gray-100 min-h-[140px] hover:bg-gray-50 transition-all relative group text-left w-full`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-gray-300 group-hover:text-black transition-colors">{item.day}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                  item.type === 'Reel' ? 'bg-blue-50 text-blue-600' :
                  item.type === 'Carousel' ? 'bg-purple-50 text-purple-600' :
                  item.type === 'Post' ? 'bg-orange-50 text-orange-600' :
                  'bg-gray-50 text-gray-500'
                }`}>
                  {item.type}
                </span>
              </div>
              <h4 className="text-sm font-semibold text-gray-800 leading-tight mb-2 group-hover:text-black">{item.title}</h4>
              <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-2">
                <Tag className="w-3 h-3" />
                <span className="font-medium">{item.pillar}</span>
              </div>
              
              <div className="mt-3 flex items-center text-[10px] font-bold text-black opacity-0 group-hover:opacity-100 transition-opacity">
                <span>VER DETALLES</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedDay && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center font-bold text-xl">
                  {selectedDay.day}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{selectedDay.title}</h3>
                  <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">{selectedDay.type} • Pilar {selectedDay.pillar}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedDay(null)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 overflow-y-auto max-h-[calc(90vh-100px)] space-y-8">
              {/* Goal section */}
              <div className="bg-gray-50 p-5 rounded-2xl flex gap-4 border border-gray-100">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-black flex-shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Objetivo</h4>
                  <p className="text-sm font-medium text-gray-700">{selectedDay.goal}</p>
                </div>
              </div>

              {/* Steps section */}
              <div className="space-y-4">
                <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400">
                  <Zap className="w-4 h-4 text-yellow-500" /> Pasos Clave
                </h4>
                <div className="grid gap-3">
                  {selectedDay.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-white border border-gray-100 rounded-xl hover:border-black/10 transition-colors">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 font-medium">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Script/Texts section */}
              {selectedDay.script && (
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400">
                    <MessageSquare className="w-4 h-4 text-blue-500" /> Guión & Textos
                  </h4>
                  <div className="p-6 bg-blue-50/50 rounded-2xl border border-blue-100 italic text-gray-800 leading-relaxed text-sm">
                    "{selectedDay.script}"
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setSelectedDay(null)}
                  className="flex-1 bg-black text-white py-4 rounded-xl font-bold text-sm hover:bg-gray-800 transition-colors"
                >
                  Listo, ¡lo tengo!
                </button>
                <button 
                  className="flex-1 bg-white border border-gray-200 text-gray-600 py-4 rounded-xl font-bold text-sm hover:bg-gray-50 transition-colors"
                >
                  Exportar a Notion
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex gap-4">
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
          <Info className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-bold text-blue-900">Navegación Interactiva</h4>
          <p className="text-sm text-blue-800/80 leading-relaxed mt-1">
            Haz clic en cualquier bloque de contenido para desplegar la <strong>Hoja de Ruta</strong>. Cada día incluye un guión base y los pasos tácticos para que el contenido de Naolor no solo sea constante, sino 100% útil.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
