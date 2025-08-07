import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Cart: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">سبد خرید شما خالی است</h2>
          <p className="text-gray-600">محصولاتی به سبد خرید خود اضافه کنید</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">سبد خرید</h2>
        <p className="text-gray-600">{cartItems.length} محصول در سبد خرید شما</p>
      </div>

      <div className="space-y-6">
        {cartItems.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center space-x-6 rtl:space-x-reverse">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-gray-900 truncate">
                  {item.name}
                </h3>
                <p className="text-gray-600 text-sm mt-1">
                  قیمت واحد: {formatPrice(item.price)}
                </p>
              </div>

              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="flex items-center bg-gray-100 rounded-lg">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:bg-gray-200 transition-colors rounded-r-lg"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  
                  <span className="px-4 py-2 font-medium">
                    {item.quantity}
                  </span>
                  
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:bg-gray-200 transition-colors rounded-l-lg"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gray-50 rounded-xl p-6">
        <div className="flex items-center justify-between text-xl font-bold text-gray-900">
          <span>مجموع کل:</span>
          <span className="text-blue-600">{formatPrice(getCartTotal())}</span>
        </div>
        
        <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors duration-200">
          ادامه فرایند خرید
        </button>
      </div>
    </div>
  );
};