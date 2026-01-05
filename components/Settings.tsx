
import React, { useState } from 'react';

interface SettingsProps {
  onBack: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onAddProduct: () => void;
  onGoHome: () => void;
  storeName: string;
  setStoreName: (name: string) => void;
  isOnline: boolean;
  setIsOnline: (val: boolean) => void;
}

const Settings: React.FC<SettingsProps> = ({ 
  onBack, isDarkMode, onToggleTheme, onAddProduct, onGoHome,
  storeName, setStoreName, isOnline, setIsOnline
}) => {
  const [isEditingName, setIsEditingName] = useState(false);

  const sections = [
    {
      title: 'Identidade da Loja',
      items: [
        { icon: 'storefront', label: 'Nome da Loja', sub: storeName, color: 'bg-blue-100 text-blue-500', action: () => setIsEditingName(true) },
        { icon: 'description', label: 'Descrição Curta', sub: 'Especialistas em moda pro', color: 'bg-blue-100 text-blue-500' },
      ]
    },
    {
      title: 'Geral & Visibilidade',
      items: [
        { icon: 'visibility', label: 'Catálogo Online', sub: isOnline ? 'Visível para clientes' : 'Loja em manutenção', type: 'toggle', color: 'bg-orange-100 text-orange-500' },
        { icon: 'notifications', label: 'Notificações Push', color: 'bg-pink-100 text-pink-500' },
      ]
    },
    {
      title: 'Backup & Dados',
      items: [
        { icon: 'cloud_upload', label: 'Sincronizar Nuvem', sub: 'Último backup: Hoje 10:45', color: 'bg-teal-100 text-teal-500' },
        { icon: 'share', label: 'Exportar Relatório CSV', color: 'bg-purple-100 text-purple-500' },
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-white dark:bg-slate-900 px-4 py-3 pt-10 backdrop-blur-md border-b border-gray-200 dark:border-slate-800">
        <h2 className="text-xl font-bold">Configurações</h2>
        <button 
          onClick={onToggleTheme}
          className="flex items-center justify-center rounded-full w-10 h-10 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-primary"
        >
          <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </header>

      <main className="flex-1 pb-32">
        <div className="flex flex-col items-center pt-8 pb-6 px-4">
          <div className="relative group">
            <div className="h-28 w-28 rounded-3xl rotate-3 bg-primary/20 absolute inset-0 -z-10"></div>
            <div className="h-28 w-28 rounded-3xl bg-cover bg-center border-4 border-white dark:border-slate-800 shadow-xl bg-[url('https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=400')]"></div>
            <div className="absolute -bottom-2 -right-2 bg-primary text-white rounded-xl p-2 shadow-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">photo_camera</span>
            </div>
          </div>
          <div className="mt-6 text-center">
            {isEditingName ? (
              <div className="flex gap-2">
                <input 
                  autoFocus
                  className="bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-1 font-bold text-center border-none focus:ring-2 focus:ring-primary"
                  value={storeName}
                  onChange={e => setStoreName(e.target.value)}
                  onBlur={() => setIsEditingName(false)}
                />
              </div>
            ) : (
              <h1 className="text-2xl font-black tracking-tight" onClick={() => setIsEditingName(true)}>{storeName}</h1>
            )}
            <p className="text-slate-400 dark:text-slate-500 text-sm mt-1">ID da Loja: #PRO-99821</p>
          </div>
        </div>

        {sections.map(section => (
          <div key={section.title} className="px-4 mt-6">
            <h3 className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3 ml-1">{section.title}</h3>
            <div className="bg-white dark:bg-slate-800/50 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-slate-800">
              {section.items.map((item, idx) => (
                <div 
                  key={item.label}
                  onClick={item.action}
                  className={`flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors ${idx !== section.items.length - 1 ? 'border-b border-gray-50 dark:border-slate-800/50' : ''}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex items-center justify-center rounded-xl shrink-0 w-10 h-10 ${item.color}`}>
                      <span className="material-symbols-outlined filled">{item.icon}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{item.label}</span>
                      {item.sub && <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">{item.sub}</span>}
                    </div>
                  </div>
                  {item.type === 'toggle' ? (
                    <div 
                      onClick={(e) => { e.stopPropagation(); setIsOnline(!isOnline); }}
                      className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${isOnline ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${isOnline ? 'right-1' : 'left-1'}`}></div>
                    </div>
                  ) : (
                    <span className="material-symbols-outlined text-slate-300 dark:text-slate-600">chevron_right</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="px-4 mt-8">
           <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-2xl border border-blue-100 dark:border-blue-800/50 flex items-center gap-4">
              <span className="material-symbols-outlined text-blue-500 text-3xl">workspace_premium</span>
              <div className="flex-1">
                 <p className="text-sm font-bold text-blue-700 dark:text-blue-400">Assinatura Pro Ativa</p>
                 <p className="text-xs text-blue-600/70 dark:text-blue-400/60 font-medium">Próxima renovação: 15 Out</p>
              </div>
           </div>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-gray-100 dark:border-slate-800 flex justify-around items-center h-[80px] pb-4 z-50">
        <button onClick={onGoHome} className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-primary transition-colors gap-1">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Início</span>
        </button>
        <button onClick={onGoHome} className="flex flex-col items-center justify-center w-full h-full text-slate-400 hover:text-primary transition-colors gap-1">
          <span className="material-symbols-outlined">inventory</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Catálogo</span>
        </button>
        <button className="flex flex-col items-center justify-center w-full h-full text-primary gap-1">
          <span className="material-symbols-outlined filled">settings</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Ajustes</span>
        </button>
      </nav>
    </div>
  );
};

export default Settings;
