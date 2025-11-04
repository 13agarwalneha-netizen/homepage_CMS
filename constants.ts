import React from 'react';
import type { Product, Template } from './types';
import { WalletIcon, ZapIcon, CreditCardIcon, ClockIcon } from './components/icons/ProductIcons';
import { BillIcon, KycClockIcon, LimitedAccessIcon, PayLaterIcon } from './components/icons/TileIcons';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'zapp_account',
    name: 'Zapp Account',
    icon: WalletIcon,
    states: [
      { id: 'onboarding_start', name: 'Get Zapp Account' },
      { id: 'onboarding_kyc_pending', name: 'KYC Pending' },
      { id: 'account_active', name: 'Account Active' },
    ],
  },
  {
    id: 'bill_hub',
    name: 'Bill Hub',
    icon: ZapIcon,
    states: [
      { id: 'no_bills', name: 'No Bills Due' },
      { id: 'bills_due', name: 'Bills Due' },
      { id: 'bill_paid', name: 'Bill Paid' },
    ],
  },
  {
    id: 'pixel_card',
    name: 'Pixel Card',
    icon: CreditCardIcon,
    states: [
      { id: 'card_apply', name: 'Apply for Card' },
      { id: 'card_bill_due', name: 'Pay Pixel Bill' },
      { id: 'card_delivered', name: 'Card Delivered' },
    ],
  },
  {
    id: 'pay_later',
    name: 'Pay Later',
    icon: ClockIcon,
    states: [
      { id: 'pl_activate', name: 'Activate Pay Later' },
      { id: 'pl_limit_available', name: 'Limit Available' },
    ],
  },
];

export const INITIAL_TEMPLATES: Template[] = [
  {
    product: 'Zapp Account',
    stateId: 'onboarding_start',
    stateName: 'Get Zapp Account',
    components: {
      header: { text: 'Get Your Zapp Account', color: '#1e293b' },
      subHeader: { text: 'Instant activation, zero balance.', color: '#475569' },
      icon: 'WalletIcon',
      cta: { text: 'Get Started', link: 'payzapp://onboarding/start' },
      tag: { text: 'Recommended', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
  {
    product: 'Zapp Account',
    stateId: 'onboarding_kyc_pending',
    stateName: 'KYC Pending',
    components: {
      header: { text: 'Finish your KYC to unlock full limits', color: '#111827' },
      subHeader: { text: 'Takes 2 minutes. No documents required.', color: '#374151' },
      icon: 'KycClockIcon',
      cta: { text: 'Complete KYC', link: 'payzapp://kyc/start' },
      tag: { text: 'Limited Access', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
  {
    product: 'Zapp Account',
    stateId: 'account_active',
    stateName: 'Account Active',
    components: {
      header: { text: 'Welcome to Zapp!', color: '#1e293b' },
      subHeader: { text: 'Your account is fully active.', color: '#475569' },
      icon: 'WalletIcon',
      cta: { text: 'Add Money', link: 'payzapp://wallet/add' },
      tag: { text: 'Active', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
  {
    product: 'Bill Hub',
    stateId: 'bills_due',
    stateName: 'Bills Due',
    components: {
      header: { text: 'Your Bills & Recharges', color: '#111827' },
      subHeader: { text: '3 bills are due this week.', color: '#374151' },
      icon: 'BillIcon',
      cta: { text: 'Pay Now', link: 'payzapp://bills/view' },
      tag: { text: 'Action Required', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
   {
    product: 'Bill Hub',
    stateId: 'no_bills',
    stateName: 'No Bills Due',
    components: {
      header: { text: 'You\'re all caught up!', color: '#1e293b' },
      subHeader: { text: 'No pending bills or recharges.', color: '#475569' },
      icon: 'BillIcon',
      cta: { text: 'View History', link: 'payzapp://bills/history' },
      tag: { text: 'Up to date', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
  {
    product: 'Bill Hub',
    stateId: 'bill_paid',
    stateName: 'Bill Paid',
    components: {
      header: { text: 'Electricity Bill Paid', color: '#1e293b' },
      subHeader: { text: 'Your payment of ₹1250 was successful.', color: '#475569' },
      icon: 'BillIcon',
      cta: { text: 'View Details', link: 'payzapp://bills/receipt/123' },
      tag: { text: 'Success', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
  {
    product: 'Pixel Card',
    stateId: 'card_bill_due',
    stateName: 'Pay Pixel Bill',
    components: {
      header: { text: 'Pay your Pixel Bill', color: '#111827' },
      subHeader: { text: 'Due in 5 days • Total amount ₹5,432.10', color: '#374151' },
      icon: 'CreditCardIcon',
      cta: { text: 'Pay Bill', link: 'payzapp://card/pay' },
      tag: { text: 'Due Soon', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
  {
    product: 'Pixel Card',
    stateId: 'card_apply',
    stateName: 'Apply for Card',
    components: {
      header: { text: 'Get the Pixel Card', color: '#1e293b' },
      subHeader: { text: '5% cashback on all spends.', color: '#475569' },
      icon: 'CreditCardIcon',
      cta: { text: 'Apply Now', link: 'payzapp://card/apply' },
      tag: { text: 'New', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
  {
    product: 'Pixel Card',
    stateId: 'card_delivered',
    stateName: 'Card Delivered',
    components: {
      header: { text: 'Your card has arrived!', color: '#1e293b' },
      subHeader: { text: 'Activate it now to start spending.', color: '#475569' },
      icon: 'CreditCardIcon',
      cta: { text: 'Activate Card', link: 'payzapp://card/activate' },
      tag: { text: 'Delivered', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
  {
    product: 'Pay Later',
    stateId: 'pl_activate',
    stateName: 'Activate Pay Later',
    components: {
      header: { text: 'Instant UPI Credit', color: '#111827' },
      subHeader: { text: 'Activate Pay Later and get up to ₹50,000.', color: '#374151' },
      icon: 'PayLaterIcon',
      cta: { text: 'Activate Now', link: 'payzapp://paylater/activate' },
      tag: { text: 'Zero Cost', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
   {
    product: 'Pay Later',
    stateId: 'pl_limit_available',
    stateName: 'Limit Available',
    components: {
      header: { text: 'Pay Later Limit: ₹35,000', color: '#1e293b' },
      subHeader: { text: 'Use it for your next UPI payment.', color: '#475569' },
      icon: 'PayLaterIcon',
      cta: { text: 'Scan & Pay', link: 'payzapp://scan' },
      tag: { text: 'Available', color: '#475569' },
      background: { type: 'none', url: '', opacity: 1 },
    },
  },
];

// FIX: Changed JSX.Element to React.ReactElement to resolve type error.
export const TILE_ICONS: { [key: string]: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement } = {
  WalletIcon,
  KycClockIcon,
  BillIcon,
  LimitedAccessIcon,
  CreditCardIcon,
  PayLaterIcon,
};

export const TEXT_LIMITS = {
  header: 35,
  subHeader: 70,
  cta: 20,
  tag: 15,
};