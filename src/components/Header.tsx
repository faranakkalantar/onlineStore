import React from 'react';
import { ShoppingCart, Store, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onPageChange }) => {
  const { getCartItemsCount } = useCart();
  const cartItemsCount = getCartItemsCount();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <Store className="w-8 h-8 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">فروشگاه آنلاین</h1>
          </div>
          
          <nav className="flex items-center space-x-6 rtl:space-x-reverse">
            <button
              onClick={() => onPageChange('products')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPage === 'products' || currentPage === 'product-detail'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              محصولات
            </button>
            
            <button
              onClick={() => onPageChange('add-product')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-2 rtl:space-x-reverse ${
                currentPage === 'add-product'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>افزودن محصول</span>
            </button>
            
            <button
              onClick={() => onPageChange('cart')}
              className={`relative px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-2 rtl:space-x-reverse ${
                currentPage === 'cart'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>سبد خرید</span>
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount > 99 ? '99+' : cartItemsCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};