import { useState } from 'react';
import { OrderItem, PRINT_PRODUCTS } from './data/printCatalog';
import { calculatePrintEstimate } from './utils/formatters';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { PriceEstimator } from './components/PriceEstimator';
import { PortfolioSection } from './components/PortfolioSection';
import { GallerySection } from './components/GallerySection';
import { TeamSection } from './components/TeamSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { OrderDrawer } from './components/OrderDrawer';

export default function App() {
  const [selectedCalculatorProductId, setSelectedCalculatorProductId] =
    useState<string>('mug-custom');
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const jumpToCalculator = (productId?: string) => {
    if (productId) {
      setSelectedCalculatorProductId(productId);
    }
    const el = document.getElementById('kalkulator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddOrderItem = (newItem: OrderItem) => {
    setOrderItems((prev) => [...prev, newItem]);
  };

  const handleUpdateOrderQty = (id: string, nextQty: number) => {
    setOrderItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const product = PRINT_PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return item;
        const variant =
          product.variants.find((v) => v.name === item.variantName) ??
          product.variants[0];
        const recalc = calculatePrintEstimate(
          product,
          variant,
          nextQty,
          item.includeDesign
        );
        return {
          ...item,
          quantity: Math.max(product.minOrder, nextQty),
          unitPrice: recalc.discountedUnitPrice,
          discountPercent: recalc.discountPercent,
          designFee: recalc.designFee,
          totalPrice: recalc.totalPrice,
        };
      })
    );
  };

  const handleRemoveOrderItem = (id: string) => {
    setOrderItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearOrders = () => {
    setOrderItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-zinc-100">
      <Navbar
        orderCount={orderItems.length}
        onOpenOrderDrawer={() => setIsDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSection onJumpToCalculator={() => jumpToCalculator()} />

        <CatalogSection
          onSelectForCalculator={(id) => jumpToCalculator(id)}
          onQuickAddOrder={(item) => {
            handleAddOrderItem(item);
            setIsDrawerOpen(true);
          }}
        />

        <PriceEstimator
          selectedProductId={selectedCalculatorProductId}
          onSelectProductId={setSelectedCalculatorProductId}
          onAddOrderItem={handleAddOrderItem}
        />

        <PortfolioSection />

        <GallerySection />

        <TeamSection />

        <ContactSection />
      </main>

      <Footer />

      <OrderDrawer
        isOpen={isDrawerOpen}
        items={orderItems}
        onClose={() => setIsDrawerOpen(false)}
        onUpdateQuantity={handleUpdateOrderQty}
        onRemoveItem={handleRemoveOrderItem}
        onClearAll={handleClearOrders}
      />
    </div>
  );
}
