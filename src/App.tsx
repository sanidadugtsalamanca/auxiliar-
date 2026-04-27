/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Copy,
  CheckCircle2,
  Search
} from 'lucide-react';
import { REPORT_DATA } from './data/report';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState(REPORT_DATA[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const activeSection = useMemo(() => 
    REPORT_DATA.find(s => s.id === activeSectionId) || REPORT_DATA[0]
  , [activeSectionId]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 text-slate-800 font-sans overflow-hidden">
      {/* Header Section */}
      <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 shadow-sm z-10 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">U</div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900 italic">SACYL Navigator</h1>
        </div>
        <div className="hidden md:flex items-center gap-3 bg-slate-100 p-1 rounded-full px-4 border border-slate-200">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Documento: Reclasificación Auxiliares</span>
        </div>
        <div className="flex gap-4 items-center">
          <button 
            onClick={toggleSidebar}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-md transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="hidden sm:flex items-center gap-4">
            <button className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-md transition-colors">Aumentar Texto</button>
            <button className="px-4 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700 transition-colors">Descargar PDF</button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside 
          className={`
            fixed lg:relative z-40 h-full w-64 border-r border-slate-200 bg-white flex flex-col shrink-0 transition-transform duration-300
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
        >
          <div className="p-4 border-b border-slate-100">
            <input type="text" placeholder="Buscar en el documento..." className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all font-sans" />
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3 px-3">Contenido del Informe</div>
            {REPORT_DATA.map((section) => (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSectionId(section.id);
                  setIsSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center px-3 py-2 text-sm rounded-md transition-all group font-medium
                  ${activeSectionId === section.id 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'text-slate-600 hover:bg-slate-50'
                  }
                `}
              >
                <span className="truncate">{section.title}</span>
                {activeSectionId === section.id && (
                  <motion.div layoutId="nav-dot" className="ml-auto w-1.5 h-1.5 bg-blue-600 rounded-full" />
                )}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Document Viewer */}
        <main className="flex-1 bg-slate-50 p-4 md:p-8 flex justify-center overflow-hidden">
          <div className="w-full max-w-2xl bg-white shadow-xl rounded-sm border border-slate-200 flex flex-col h-full relative overflow-hidden group/main">
            <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSectionId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="markdown-body"
                >
                  <div className="mb-8">
                    <p className="text-blue-600 font-bold text-[10px] uppercase tracking-[0.2em] mb-2">
                      {activeSection.type ? `Sección ${activeSection.type.toUpperCase()}` : 'SECCIÓN 1.0'}
                    </p>
                    <h2 className="text-3xl font-serif font-bold text-slate-900 leading-tight mb-4">{activeSection.title}</h2>
                    <hr className="w-12 border-t-2 border-blue-500 mb-6" />
                  </div>

                  <div className="font-serif text-lg leading-relaxed text-slate-700 space-y-6">
                    <p>{activeSection.content}</p>

                    {activeSection.subsections && (
                      <div className="space-y-8 mt-12 bg-slate-50/50 p-6 rounded-lg border border-slate-100">
                        {activeSection.subsections.map((sub, idx) => (
                          <div key={idx} className="relative pl-6 border-l-2 border-blue-200">
                            <h3 className="font-bold text-slate-900 mb-2 italic">{sub.title}</h3>
                            <p className="text-base text-slate-600 leading-relaxed">{sub.content}</p>
                            {activeSection.type === 'model' && (
                              <button 
                                onClick={() => handleCopy(sub.content, `sub-${idx}`)}
                                className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-blue-600 uppercase hover:text-blue-800 transition-colors"
                              >
                                {copiedSection === `sub-${idx}` ? (
                                  <><CheckCircle2 className="w-3 h-3" /> Copiado</>
                                ) : (
                                  <><Copy className="w-3 h-3" /> Copiar Texto</>
                                )}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Document Footer */}
            <div className="mt-auto px-12 py-6 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 font-bold tracking-widest uppercase shrink-0">
              <span>PÁGINA {REPORT_DATA.indexOf(activeSection) + 1} DE {REPORT_DATA.length}</span>
              <div className="flex gap-4">
                <span 
                  className="hover:text-blue-600 cursor-pointer transition-colors"
                  onClick={() => {
                    const prev = REPORT_DATA[REPORT_DATA.indexOf(activeSection) - 1];
                    if (prev) setActiveSectionId(prev.id);
                  }}
                >
                  {REPORT_DATA.indexOf(activeSection) > 0 ? 'ANTERIOR' : ''}
                </span>
                <span 
                  className="hover:text-blue-600 cursor-pointer transition-colors"
                  onClick={() => {
                    const next = REPORT_DATA[REPORT_DATA.indexOf(activeSection) + 1];
                    if (next) setActiveSectionId(next.id);
                  }}
                >
                   {REPORT_DATA.indexOf(activeSection) < REPORT_DATA.length - 1 ? 'SIGUIENTE' : 'FIN'}
                </span>
              </div>
            </div>
          </div>
        </main>

        {/* Info Panel */}
        <aside className="hidden xl:flex w-72 border-l border-slate-200 bg-white p-6 shrink-0 flex-col overflow-y-auto custom-scrollbar">
          <h3 className="text-sm font-bold text-slate-900 mb-6">Detalles Estratégicos</h3>
          
          {/* Quick Google Search */}
          <section className="mb-8 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase block mb-3 tracking-widest">Buscador Rápido</span>
            <div className="relative group">
              <input 
                type="text" 
                id="google-search-input"
                placeholder="Buscar en Google..." 
                className="w-full pl-3 pr-8 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all font-sans"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    window.open(`https://www.google.com/search?q=${encodeURIComponent((e.target as HTMLInputElement).value)}`, '_blank');
                  }
                }}
              />
              <button 
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors"
                onClick={() => {
                  const input = document.getElementById('google-search-input') as HTMLInputElement;
                  if (input.value) window.open(`https://www.google.com/search?q=${encodeURIComponent(input.value)}`, '_blank');
                }}
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-[9px] text-slate-400 mt-2 italic leading-tight">Presiona Enter para buscar normativa externa.</p>
          </section>

          <div className="space-y-8">
            <section>
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-2 tracking-widest">Resumen Ejecutivo</span>
              <p className="text-xs text-slate-500 leading-relaxed font-serif">
                Este análisis establece las bases legales y sindicales para la equiparación funcional basada en la Ley 2/2007.
              </p>
            </section>
            
            <section>
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-2 tracking-widest">Etiquetas Críticas</span>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] rounded uppercase font-bold tracking-tighter">SACYL</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] rounded uppercase font-bold tracking-tighter">Ley 2/2007</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] rounded uppercase font-bold tracking-tighter">UGT</span>
              </div>
            </section>

            <section className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
              <span className="text-[10px] font-bold text-blue-400 uppercase block mb-3 tracking-widest">Recursos Relacionados</span>
              <ul className="space-y-4">
                <li className="text-[11px] font-bold text-blue-900 border-b border-blue-100 pb-2 cursor-pointer hover:translate-x-1 transition-transform flex items-center justify-between">
                  Estatuto Marco →
                </li>
                <li className="text-[11px] font-bold text-blue-900 cursor-pointer hover:translate-x-1 transition-transform flex items-center justify-between">
                  Precedente Navarra →
                </li>
              </ul>
            </section>

            <div className="mt-auto">
              <div className="bg-slate-900 rounded-xl p-4 text-white shadow-lg overflow-hidden relative">
                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/20 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2" />
                <div className="text-[10px] text-slate-400 mb-1 font-bold tracking-widest">ESTADO DEL PROCESO</div>
                <div className="text-lg font-mono font-bold">{Math.round(((REPORT_DATA.indexOf(activeSection) + 1) / REPORT_DATA.length) * 100)}%</div>
                <div className="w-full bg-slate-800 h-1 mt-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((REPORT_DATA.indexOf(activeSection) + 1) / REPORT_DATA.length) * 100}%` }}
                    className="bg-blue-400 h-full rounded-full" 
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
