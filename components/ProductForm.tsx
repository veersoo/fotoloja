
import React, { useState, useEffect } from 'react';
import { Product, Category } from '../types';

interface ProductFormProps {
  product?: Product;
  imageUri: string | null;
  onSave: (data: Partial<Product>) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, imageUri, onSave, onDelete, onBack, isDarkMode, onToggleTheme }) => {
  const [name, setName] = useState(product?.name || '');
  const [price, setPrice] = useState(product?.price.toString() || '');
  const [stock, setStock] = useState(product?.stock?.toString() || '0');
  const [sku, setSku] = useState(product?.sku || '');
  const [description, setDescription] = useState(product?.description || '');
  const [category, setCategory] = useState<Category>(product?.category || Category.CLOTHING);
  const [directImageUrl, setDirectImageUrl] = useState(product?.imageUrl || '');

  // Sincroniza se vier da câmera
  useEffect(() => {
    if (imageUri && !product) {
       setDirectImageUrl(imageUri);
    }
  }, [imageUri, product]);

  const handleSubmit = () => {
    if (!name.trim()) return alert('Nome do produto é obrigatório');
    onSave({
      name,
      price: parseFloat(price) || 0,
      stock: parseInt(stock) || 0,
      sku: sku || `SKU-${Math.floor(Math.random() * 10000)}`,
      description,
      category,
      imageUrl: directImageUrl
    });
  };

  return (
    <div className="flex flex-col h-screen">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-white dark:bg-slate-900 p-4 pt-10 border-b border-slate-100 dark:border-slate-800">
        <button 
          onClick={onBack}
          className="text-slate-900 dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold flex-1 text-center">
          {product ? 'Editar Produto' : 'Novo Produto'}
        </h2>
        <button 
          onClick={onToggleTheme}
          className="text-slate-900 dark:text-white flex size-10 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>
      </header>

      <main className="flex-1 flex flex-col p-4 gap-6 pb-24 overflow-y-auto no-scrollbar">
        <div className="flex flex-col items-center gap-3">
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-inner border border-slate-200 dark:border-slate-700">
            <img 
              src={directImageUrl || 'https://via.placeholder.com/400x250?text=Sem+Imagem'} 
              className="w-full h-full object-cover"
              onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/400x250?text=Link+Invalido')}
            />
          </div>
          
          <div className="w-full flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Link Direto da Imagem (URL)</label>
            <div className="flex gap-2">
               <input 
                className="flex-1 rounded-xl text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 h-11 px-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all" 
                placeholder="https://exemplo.com/foto.jpg" 
                value={directImageUrl}
                onChange={e => setDirectImageUrl(e.target.value)}
              />
              <button 
                onClick={() => setDirectImageUrl('')}
                className="flex size-11 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400"
              >
                <span className="material-symbols-outlined">delete_sweep</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Nome do Produto</label>
            <input 
              className="rounded-xl text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 h-12 px-4 focus:ring-2 focus:ring-primary/20 transition-all font-medium" 
              placeholder="Ex: Tênis Runner Pro" 
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Preço (R$)</label>
              <input 
                className="rounded-xl text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 h-12 px-4 focus:ring-2 focus:ring-primary/20 transition-all" 
                type="number"
                value={price}
                onChange={e => setPrice(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-slate-500 uppercase ml-1">Estoque Inicial</label>
              <input 
                className="rounded-xl text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 h-12 px-4 focus:ring-2 focus:ring-primary/20 transition-all" 
                type="number"
                value={stock}
                onChange={e => setStock(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Código SKU</label>
            <input 
              className="rounded-xl text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 h-12 px-4 focus:ring-2 focus:ring-primary/20 transition-all" 
              placeholder="OPCIONAL-123" 
              value={sku}
              onChange={e => setSku(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Categoria</label>
            <select 
              className="w-full rounded-xl text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 h-12 px-4 focus:ring-2 focus:ring-primary/20 transition-all"
              value={category}
              onChange={e => setCategory(e.target.value as Category)}
            >
              {Object.values(Category).map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Descrição Detalhada</label>
            <textarea 
              className="rounded-xl text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 min-h-[100px] p-4 focus:ring-2 focus:ring-primary/20 transition-all" 
              placeholder="Informações técnicas, cores disponíveis..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          {product && (
            <button 
              onClick={() => onDelete(product.id)}
              className="flex items-center justify-center gap-2 py-4 text-red-500 font-bold hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors mt-4"
            >
              <span className="material-symbols-outlined">delete_forever</span>
              Excluir do Inventário
            </button>
          )}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 z-20 max-w-md mx-auto flex gap-3">
        <button 
          onClick={onBack}
          className="flex-1 h-12 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl active:scale-[0.98] transition-all"
        >
          Cancelar
        </button>
        <button 
          onClick={handleSubmit}
          className="flex-[2] h-12 bg-primary hover:bg-blue-600 active:scale-[0.98] text-white text-base font-bold rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all"
        >
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          {product ? 'Atualizar' : 'Salvar no Estoque'}
        </button>
      </div>
    </div>
  );
};

export default ProductForm;
