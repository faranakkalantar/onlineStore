import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';
import { ProductDetail } from './components/ProductDetail';
import { Cart } from './components/Cart';
import { AddProduct } from './components/AddProduct';
import { products as initialProducts } from './data/products';
import { Product } from './types';

type Page = 'products' | 'product-detail' | 'cart' | 'add-product';

// Sample images for new products
const sampleImages = [
  'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/325153/pexels-photo-325153.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1334598/pexels-photo-1334598.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=800'
];

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('products');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product-detail');
  };

  const handleBackToProducts = () => {
    setSelectedProductId(null);
    setCurrentPage('products');
  };

  const handleProductAdded = (newProduct: { name: string; price: number; description: string }) => {
    const randomImage = sampleImages[Math.floor(Math.random() * sampleImages.length)];
    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      price: newProduct.price,
      description: newProduct.description,
      image: randomImage
    };
    
    setProducts(prev => [product, ...prev]);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'products':
        return (
          <ProductList
            products={products}
            onProductClick={handleProductClick}
          />
        );
      
      case 'product-detail':
        const selectedProduct = products.find(p => p.id === selectedProductId);
        if (!selectedProduct) {
          return <div>محصول یافت نشد</div>;
        }
        return (
          <ProductDetail
            product={selectedProduct}
            onBack={handleBackToProducts}
          />
        );
      
      case 'cart':
        return <Cart />;
      
      case 'add-product':
        return <AddProduct onProductAdded={handleProductAdded} />;
      
      default:
        return <ProductList products={products} onProductClick={handleProductClick} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <Header currentPage={currentPage} onPageChange={setCurrentPage} />
        <main>
          {renderCurrentPage()}
        </main>
      </div>
    </CartProvider>
  );
}

export default App;