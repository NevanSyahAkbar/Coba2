import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import { Product } from './types';

type AppView = 'home' | 'product-detail';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedProduct(null);
  };

  if (!user) {
    return <AuthPage />;
  }

  switch (currentView) {
    case 'product-detail':
      return selectedProduct ? (
        <ProductDetailPage
          product={selectedProduct}
          onBack={handleBackToHome}
        />
      ) : null;
    
    default:
      return <HomePage onProductClick={handleProductClick} />;
  }
};

function App() {
  return (
    <AuthProvider>
      <div className="font-sans antialiased">
        <AppContent />
      </div>
    </AuthProvider>
  );
}

export default App;