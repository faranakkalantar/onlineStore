import React from 'react';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  const { addToCart, cartItems } = useCart();

  const cartItem = cartItems.find(item => item.id === product.id);
  const quantityInCart = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    addToCart(product);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 rtl:space-x-reverse text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowRight className="w-5 h-5" />
        <span>بازگشت به محصولات</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="aspect-w-1 aspect-h-1">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 lg:h-full object-cover rounded-xl shadow-lg"
          />
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            <p className="text-4xl font-bold text-blue-600 mb-6">
              {formatPrice(product.price)}
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">توضیحات محصول</h3>
            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="border-t pt-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg font-medium text-gray-700">
                وضعیت سبد خرید:
              </span>
              {quantityInCart > 0 ? (
                <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium">
                  {quantityInCart} عدد در سبد خرید
                </span>
              ) : (
                <span className="text-gray-500">محصول در سبد خرید نیست</span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors duration-200 flex items-center justify-center space-x-3 rtl:space-x-reverse"
            >
              <ShoppingCart className="w-6 h-6" />
              <span>افزودن به سبد خرید</span>
            </button>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
            <h4 className="font-semibold text-gray-900 mb-3">مزایای خرید:</h4>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>ضمانت اصالت کالا</span>
              </li>
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>ارسال رایگان</span>
              </li>
              <li className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>پشتیبانی 24 ساعته</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
