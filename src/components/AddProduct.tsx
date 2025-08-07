import React, { useState } from 'react';
import { Check, AlertCircle } from 'lucide-react';

interface AddProductProps {
  onProductAdded: (product: { name: string; price: number; description: string }) => void;
}

interface FormData {
  name: string;
  price: string;
  description: string;
}

interface FormErrors {
  name?: string;
  price?: string;
  description?: string;
}

export const AddProduct: React.FC<AddProductProps> = ({ onProductAdded }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    price: '',
    description: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'نام محصول الزامی است';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'نام محصول باید حداقل 3 کاراکتر باشد';
    }
    
    if (!formData.price.trim()) {
      newErrors.price = 'قیمت محصول الزامی است';
    } else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'قیمت باید یک عدد مثبت باشد';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'توضیحات محصول الزامی است';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'توضیحات باید حداقل 10 کاراکتر باشد';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onProductAdded({
        name: formData.name.trim(),
        price: Number(formData.price),
        description: formData.description.trim()
      });
      
      setFormData({ name: '', price: '', description: '' });
      setErrors({});
      setIsSubmitted(true);
      
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">افزودن محصول جدید</h2>
        <p className="text-gray-600">اطلاعات محصول جدید را وارد کنید</p>
      </div>

      {isSubmitted && (
        <div className="mb-6 p-4 bg-green-100 border border-green-200 rounded-lg flex items-center space-x-3 rtl:space-x-reverse">
          <Check className="w-5 h-5 text-green-600" />
          <span className="text-green-800">محصول با موفقیت اضافه شد!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-8 space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            نام محصول *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="مثال: لپ‌تاپ گیمینگ"
          />
          {errors.name && (
            <div className="mt-2 flex items-center space-x-2 rtl:space-x-reverse text-red-600 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>{errors.name}</span>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
            قیمت محصول (تومان) *
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
              errors.price ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="مثال: 45000000"
            min="0"
          />
          {errors.price && (
            <div className="mt-2 flex items-center space-x-2 rtl:space-x-reverse text-red-600 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>{errors.price}</span>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            توضیحات محصول *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={5}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none ${
              errors.description ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="توضیحات کاملی از محصول ارائه دهید..."
          />
          {errors.description && (
            <div className="mt-2 flex items-center space-x-2 rtl:space-x-reverse text-red-600 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>{errors.description}</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors duration-200"
        >
          اضافه کردن محصول
        </button>
      </form>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-blue-800 text-sm">
          <strong>نکته:</strong> پس از افزودن محصول، تصویری از مجموعه تصاویر موجود به صورت خودکار به محصول اختصاص داده می‌شود.
        </p>
      </div>
    </div>
  );
};