export type PaymentMethodId = 'qris' | 'gopay' | 'dana' | 'jago' | 'ovo' | 'linkaja';

export type ShippingMethodId = 'regular' | 'instant' | 'express';

export type VoucherId = 'ship-1' | 'ship-2' | 'cashback' | null;

type CheckoutDraft = {
  protection: boolean;
  message: string;
  voucherId: VoucherId;
  shippingId: ShippingMethodId;
  paymentId: PaymentMethodId | null;
};

export const checkoutDraft: CheckoutDraft = {
  protection: false,
  message: '',
  voucherId: null,
  shippingId: 'regular',
  paymentId: null,
};

export const ORDER_QTY = 2;
export const UNIT_PRICE = 99;
export const SHIPPING_BASE = 10;
export const TAX = 5;
export const PROTECTION_UNIT = 1;
export const SERVICE_FEE = 1;
export const VOUCHER_DISCOUNT = 15;

export const shippingOptions = [
  {
    id: 'regular' as const,
    title: 'Regular',
    eta: 'Garansi tiba 2 - 4 Nov',
    price: 0,
    was: 5,
  },
  {
    id: 'instant' as const,
    title: 'Instant',
    eta: 'Garansi tiba 2 - 4 Nov',
    price: 7,
  },
  {
    id: 'express' as const,
    title: 'Express',
    eta: 'Garansi tiba 2 - 4 Nov',
    price: 10,
  },
];

export const paymentOptions: {
  id: PaymentMethodId;
  label: string;
  preview?: boolean;
}[] = [
  { id: 'qris', label: 'QRIS' },
  { id: 'gopay', label: 'Gopay' },
  { id: 'dana', label: 'Dana' },
  { id: 'jago', label: 'Bank Jago' },
  { id: 'ovo', label: 'OVO' },
  { id: 'linkaja', label: 'Link Aja' },
];

export const vouchers = [
  {
    id: 'ship-1' as const,
    section: 'Free shipping voucher',
    title: 'Free shipping',
    detail: '$15 shipping discount on orders over $50',
    expires: 'Expires in 13 hours',
    urgent: true,
  },
  {
    id: 'ship-2' as const,
    section: 'Free shipping voucher',
    title: 'Free shipping',
    detail: '$15 shipping discount on orders over $50',
    expires: 'Expires in 13 hours',
    urgent: true,
  },
  {
    id: 'cashback' as const,
    section: 'Cashback',
    title: 'Discounts up to 20% off, up to $50',
    detail: 'Minimum purchase of $149',
    expires: 'Expires in 2 days',
    urgent: false,
  },
];

export function formatMoney(amount: number) {
  const sign = amount < 0 ? '-' : '';
  return `${sign}$${Math.abs(amount).toFixed(2).replace('.', ',')}`;
}

export function getCheckoutTotals(draft: CheckoutDraft = checkoutDraft) {
  const subtotal = UNIT_PRICE * ORDER_QTY;
  const protection = draft.protection ? PROTECTION_UNIT * ORDER_QTY : 0;
  const voucher = draft.voucherId ? VOUCHER_DISCOUNT : 0;
  const total = subtotal + SHIPPING_BASE + TAX + protection + SERVICE_FEE - voucher;
  return { subtotal, protection, voucher, total };
}
