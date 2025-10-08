import React, { useState } from 'react';
import { ArrowLeft, Star, Plus, Minus, Heart, Share } from 'lucide-react';
import { Product } from '../types';
import Button from '../components/UI/Button';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, onBack }) => {
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [selectedSize, setSelectedSize] = useState('Medium');
  const [isFavorite, setIsFavorite] = useState(false);

  const sizes = ['Small', 'Medium', 'Large'];
  const sizeMultipliers = { Small: 0.8, Medium: 1, Large: 1.3 };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getCurrentPrice = () => {
    return product.price * sizeMultipliers[selectedSize as keyof typeof sizeMultipliers];
  };

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsAddingToCart(false);
    alert(`Added ${quantity} ${selectedSize} ${product.name} to cart!`);
  };

  const adjustQuantity = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-emerald-500 text-white px-4 py-6 rounded-b-3xl">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="p-2 hover:bg-emerald-600 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold">Detail</h1>
          <div className="flex space-x-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="p-2 hover:bg-emerald-600 rounded-full transition-colors"
            >
              <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button className="p-2 hover:bg-emerald-600 rounded-full transition-colors">
              <Share className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 relative z-10 space-y-4">
        {/* Product Image */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover rounded-2xl"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-2 flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="font-medium text-sm">{product.rating}</span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
            <p className="text-emerald-500 text-sm font-medium mt-1">{product.category}</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
              <span className="font-medium">{product.rating}</span>
            </div>
            <span className="text-gray-400">•</span>
            <span className="text-gray-600 text-sm">({product.reviews} reviews)</span>
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>
        </div>

        {/* Size Selection */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Size</h3>
          <div className="flex space-x-3">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                  selectedSize === size
                    ? 'bg-emerald-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-emerald-50'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity and Price */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Quantity</h3>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => adjustQuantity(-1)}
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => adjustQuantity(1)}
                  disabled={quantity >= 10}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Total Price</p>
              <p className="text-2xl font-bold text-emerald-500">
                {formatPrice(getCurrentPrice() * quantity)}
              </p>
            </div>
          </div>

          <Button
            onClick={handleAddToCart}
            loading={isAddingToCart}
            className="w-full"
            size="lg"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;