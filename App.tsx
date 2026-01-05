
import React, { useState, useEffect, useCallback } from 'react';
import { AppView, Product, Category } from './types';
import { INITIAL_PRODUCTS } from './constants';
import Home from './components/Home';
import CameraView from './components/CameraView';
import ProductForm from './components/ProductForm';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [storeName, setStoreName] = useState('Minha Loja Pro');
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleAddProduct = useCallback(() => {
    setCapturedImage(null);
    setEditingProduct(null);
    setView('camera');
  }, []);

  const handleEditProduct = useCallback((product: Product) => {
    setEditingProduct(product);
    setCapturedImage(product.imageUrl);
    setView('details');
  }, []);

  // Fix: Added missing handlePhotoCaptured callback to handle image capture from camera
  const handlePhotoCaptured = useCallback((imageUri: string) => {
    setCapturedImage(imageUri);
    setView('details');
  }, []);

  const handleSaveProduct = useCallback((productData: Partial<Product>) => {
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, ...productData } as Product : p));
    } else {
      const newProduct: Product = {
        id: Math.random().toString(36).substr(2, 9),
        name: productData.name || 'Novo Produto',
        price: productData.price || 0,
        sku: productData.sku || `SKU-${Math.floor(Math.random() * 1000)}`,
        category: productData.category || Category.CLOTHING,
        stock: productData.stock ?? 0,
        imageUrl: productData.imageUrl || capturedImage || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
        description: productData.description || ''
      };
      setProducts(prev => [newProduct, ...prev]);
    }
    setView('home');
    setEditingProduct(null);
    setCapturedImage(null);
  }, [editingProduct, capturedImage]);

  const handleDeleteProduct = useCallback((id: string) => {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
      setView('home');
    }
  }, []);

  const handleBack = useCallback(() => {
    if (view === 'camera') setView('home');
    else if (view === 'details') setView('home');
    else setView('home');
  }, [view]);

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans transition-colors duration-300">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-white dark:bg-slate-900 shadow-2xl">
        {view === 'home' && (
          <Home 
            products={products} 
            onAdd={handleAddProduct} 
            onEdit={handleEditProduct} 
            onGoSettings={() => setView('settings')}
            isDarkMode={isDarkMode}
            onToggleTheme={() => setIsDarkMode(!isDarkMode)}
            storeName={storeName}
          />
        )}

        {view === 'camera' && (
          <CameraView 
            onCapture={handlePhotoCaptured} 
            onClose={handleBack} 
            isDarkMode={isDarkMode}
            onToggleTheme={() => setIsDarkMode(!isDarkMode)}
          />
        )}

        {view === 'details' && (
          <ProductForm 
            product={editingProduct || undefined} 
            imageUri={capturedImage}
            onSave={handleSaveProduct} 
            onDelete={handleDeleteProduct}
            onBack={handleBack}
            isDarkMode={isDarkMode}
            onToggleTheme={() => setIsDarkMode(!isDarkMode)}
          />
        )}

        {view === 'settings' && (
          <Settings 
            onBack={handleBack} 
            isDarkMode={isDarkMode}
            onToggleTheme={() => setIsDarkMode(!isDarkMode)}
            onAddProduct={handleAddProduct}
            onGoHome={() => setView('home')}
            storeName={storeName}
            setStoreName={setStoreName}
            isOnline={isOnline}
            setIsOnline={setIsOnline}
          />
        )}
      </div>
    </div>
  );
};

export default App;
