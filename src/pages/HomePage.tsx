import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin } from 'lucide-react';
import Header from '../components/Layout/Header';
import ProductList from '../components/Products/ProductList';
import { mockProducts } from '../data/products';
import { Product } from '../types';

interface HomePageProps {
  onProductClick: (product: Product) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onProductClick }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['All', 'Espresso', 'Cappuccino', 'Latte', 'Americano', 'Mocha'];

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProducts(mockProducts);
      setIsLoading(false);
    };

    loadProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header showProfile showNotification />
      
      <div className="px-4 -mt-4 relative z-10">
        {/* Delivery Banner */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-gray-600 text-sm">Deliver to</p>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span className="font-semibold text-gray-900">Jl. Kaliurang KM 14</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-600 text-sm">Within</p>
              <p className="font-semibold text-gray-900">30 min</p>
            </div>
          </div>
          
          <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-emerald-800">Free Delivery ✨</p>
                <p className="text-emerald-600 text-sm">On orders above Rp 50.000</p>
              </div>
              <div className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                Order Now
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search your coffee..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border-0 rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500 text-gray-900"
          />
        </div>

        {/* Category Filter */}
        <div className="flex space-x-3 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-2xl text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-emerald-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Section */}
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">
                Popular Coffee
              </h3>
              <span className="text-emerald-500 text-sm font-medium">See all</span>
            </div>
            
            {filteredProducts.length > 0 ? (
              <ProductList products={filteredProducts} onProductClick={onProductClick} />
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500">No coffee found</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;