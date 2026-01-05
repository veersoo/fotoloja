
import React, { useState, useMemo } from 'react';
import { Product } from '../types';

interface HomeProps {
  products: Product[];
  onAdd: () => void;
  onEdit: (p: Product) => void;
  onGoSettings: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  storeName: string;
}

type Filter = 'Todos' | 'Em estoque' | 'Baixo estoque' | 'Sem estoque';

const Home: React.FC<HomeProps> = ({ products, onAdd, onEdit, onGoSettings, isDarkMode, onToggleTheme, storeName }) => {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<Filter>('Todos');

  const stats = useMemo(() => {
    return {
      total: products.length,
      outOfStock: products.filter(p => p.stock === 0).length,
      value: products.reduce((acc, p) => acc + (p.price * p.stock), 0)
    };
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                            p.sku.toLowerCase().includes(search.toLowerCase());
      
      const matchesFilter = 
        activeFilter === 'Todos' ? true :
        activeFilter === 'Em estoque' ? p.stock > 10 :
        activeFilter === 'Baixo estoque' ? p.stock > 0 && p.stock <= 10 :
        activeFilter === 'Sem estoque' ? p.stock === 0 : true;

      return matchesSearch && matchesFilter;
    });
  }, [products, search, activeFilter]);

  const filters: Filter[] = ['Todos', 'Em estoque', 'Baixo estoque', 'Sem estoque'];

  return (
    <>
      <header className="sticky top-0 z-20 flex flex-col bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 transition-colors">
        <div className="flex items-center justify-between px-4 pt-10 pb-2">
          <button 
            onClick={onGoSettings}
            className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-800 dark:text-slate-200"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
          <div className="flex flex-col items-center flex-1">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{storeName}</h2>
            <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Dashboard Pro</span>
          </div>
          <button 
            onClick={onToggleTheme}
            className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-800 dark:text-slate-200"
          >
            <span className={`material-symbols-outlined ${isDarkMode ? 'filled' : ''}`}>
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>

        {/* Quick Stats Panel */}
        <div className="px-4 py-3 grid grid-cols-3 gap-2">
           <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl border border-slate-100 dark:border-slate-700/50">
              <p className="text-[10px] text-slate-500 font-medium uppercase">Total</p>
              <p className="text-lg font-bold text-primary">{stats.total}</p>
           </div>
           <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl border border-slate-100 dark:border-slate-700/50">
              <p className="text-[10px] text-slate-500 font-medium uppercase">Esgotado</p>
              <p className="text-lg font-bold text-red-500">{stats.outOfStock}</p>
           </div>
           <div className="bg-slate-50 dark:bg-slate-800/50 p-2 rounded-xl border border-slate-100 dark:border-slate-700/50">
              <p className="text-[10px] text-slate-500 font-medium uppercase">Valor Stock</p>
              <p className="text-sm font-bold text-green-600 truncate">R$ {stats.value.toFixed(0)}</p>
           </div>
        </div>

        <div className="px-4 pb-4">
          <div className="flex h-11 w-full items-stretch rounded-xl shadow-sm bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 transition-colors">
            <div className="text-slate-400 flex items-center justify-center pl-3 pr-2">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input 
              className="flex-1 bg-transparent text-slate-900 dark:text-white focus:outline-0 focus:ring-0 border-none h-full placeholder:text-slate-400 text-sm" 
              placeholder="Buscar por nome ou SKU..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-1 pb-32 pt-2 overflow-y-auto no-scrollbar">
        <div className="flex gap-2 px-4 py-2 overflow-x-auto no-scrollbar">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeFilter === f 
                  ? 'bg-primary text-white shadow-sm shadow-primary/30' 
                  : 'bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="px-4 py-3 flex justify-between items-center">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            {filteredProducts.length} itens listados
          </p>
        </div>

        {filteredProducts.map(product => (
          <div 
            key={product.id}
            onClick={() => onEdit(product)}
            className={`group relative flex items-center gap-4 bg-white dark:bg-slate-900 px-4 py-3 border-b border-gray-50 dark:border-slate-800/50 hover:bg-gray-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer ${product.stock === 0 ? 'opacity-80' : ''}`}
          >
            <div className="relative shrink-0">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-xl size-16 shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden" 
              >
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/150?text=Sem+Foto')} />
              </div>
              <span className={`absolute -top-2 -right-2 flex px-1.5 h-5 min-w-5 items-center justify-center rounded-full text-[10px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-slate-900 ${
                product.stock === 0 ? 'bg-red-500' : product.stock <= 10 ? 'bg-orange-400' : 'bg-green-500'
              }`}>
                {product.stock}
              </span>
            </div>
            <div className="flex flex-col flex-1 justify-center min-w-0">
              <div className="flex justify-between items-start">
                <p className="text-slate-900 dark:text-white text-base font-semibold leading-tight line-clamp-1 mr-2 group-hover:text-primary transition-colors">
                  {product.name}
                </p>
                <p className="text-base font-bold text-primary whitespace-nowrap">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </p>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">SKU: {product.sku}</span>
                <span className="text-slate-300 dark:text-slate-700">|</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{product.category}</span>
              </div>
            </div>
            <div className="shrink-0 self-center">
              <span className="material-symbols-outlined text-slate-300 dark:text-slate-700">chevron_right</span>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 px-10 text-center">
            <span className="material-symbols-outlined text-slate-300 dark:text-slate-700 text-6xl mb-4">inventory_2</span>
            <p className="text-slate-500 dark:text-slate-400">Nenhum produto encontrado.</p>
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 w-full max-w-md mx-auto z-30 pointer-events-none">
        <button 
          onClick={onAdd}
          className="pointer-events-auto flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-white shadow-xl shadow-primary/40 hover:bg-blue-600 active:scale-[0.98] transition-all transform mb-2"
        >
          <span className="material-symbols-outlined text-[24px]">add_photo_alternate</span>
          <span className="text-base font-bold tracking-wide">Novo Item de Estoque</span>
        </button>
      </div>
    </>
  );
};

export default Home;
