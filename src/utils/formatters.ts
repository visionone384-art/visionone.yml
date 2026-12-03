import { PrintProduct, ProductVariant } from '../data/printCatalog';

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export interface PriceCalculationResult {
  unitBasePrice: number;
  discountPercent: number;
  discountedUnitPrice: number;
  printSubtotal: number;
  designFee: number;
  totalPrice: number;
  savingsAmount: number;
}

export function calculatePrintEstimate(
  product: PrintProduct,
  variant: ProductVariant,
  quantity: number,
  includeDesign: boolean
): PriceCalculationResult {
  const safeQty = Math.max(product.minOrder, quantity || product.minOrder);

  let appliedDiscount = 0;
  for (const tier of product.discountTiers) {
    if (safeQty >= tier.minQty && tier.discountPercent > appliedDiscount) {
      appliedDiscount = tier.discountPercent;
    }
  }

  const unitBasePrice = variant.basePrice;
  const discountedUnitPrice = Math.round(unitBasePrice * (1 - appliedDiscount / 100));
  const printSubtotal = discountedUnitPrice * safeQty;
  const rawSubtotal = unitBasePrice * safeQty;
  const savingsAmount = rawSubtotal - printSubtotal;
  const designFee = includeDesign ? variant.designFee : 0;
  const totalPrice = printSubtotal + designFee;

  return {
    unitBasePrice,
    discountPercent: appliedDiscount,
    discountedUnitPrice,
    printSubtotal,
    designFee,
    totalPrice,
    savingsAmount,
  };
}
