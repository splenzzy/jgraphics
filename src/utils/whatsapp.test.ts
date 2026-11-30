import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  filterPortfolioItems,
  formatWhatsAppMessage,
  validateQuoteForm,
} from './whatsapp';
import { PORTFOLIO_ITEMS } from '../data/studioData';

test('validateQuoteForm returns errors when required fields are blank', () => {
  const result = validateQuoteForm({
    serviceCategory: '',
    quantity: '   ',
    notes: '',
    location: '',
    customerName: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.serviceCategory);
  assert.ok(result.errors.quantity);
  assert.ok(result.errors.location);
});

test('validateQuoteForm passes when service, quantity, and location are provided', () => {
  const result = validateQuoteForm({
    serviceCategory: '3D Signage & LED Wall Signs',
    quantity: '1 backlit 4ft circular logo',
    notes: 'Gold acrylic with warm LED halo',
    location: 'Wuse II, Abuja',
    customerName: 'Amina Bello',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('formatWhatsAppMessage includes all provided fields cleanly', () => {
  const msg = formatWhatsAppMessage({
    serviceCategory: 'Product Packaging & Pouches',
    quantity: '500 stand-up pouches',
    notes: 'Matte purple with gold foil logo',
    location: 'Garki, Abuja',
    customerName: 'HushPearl',
  });

  assert.match(msg, /\*Service:\* Product Packaging & Pouches/);
  assert.match(msg, /\*Estimated Quantity \/ Size:\* 500 stand-up pouches/);
  assert.match(msg, /\*Delivery \/ Installation Location:\* Garki, Abuja/);
  assert.match(msg, /\*Name \/ Business:\* HushPearl/);
  assert.match(msg, /\*Customization Notes:\* Matte purple with gold foil logo/);
});

test('buildWhatsAppUrl generates properly encoded wa.me URL', () => {
  const url = buildWhatsAppUrl('2348122565418', 'Hello J Graphics!');
  assert.equal(url, 'https://wa.me/2348122565418?text=Hello%20J%20Graphics!');
});

test('filterPortfolioItems returns all items for All Work and filters specific categories', () => {
  const all = filterPortfolioItems(PORTFOLIO_ITEMS, 'All Work');
  assert.equal(all.length, PORTFOLIO_ITEMS.length);

  const signage = filterPortfolioItems(PORTFOLIO_ITEMS, '3D & LED Signage');
  assert.equal(signage.length, 4);
  assert.ok(signage.every((item) => item.category === '3D & LED Signage'));

  const packaging = filterPortfolioItems(PORTFOLIO_ITEMS, 'Packaging & Bags');
  assert.equal(packaging.length, 2);

  const souvenirs = filterPortfolioItems(PORTFOLIO_ITEMS, 'Souvenirs & Gifts');
  assert.equal(souvenirs.length, 3);

  const frames = filterPortfolioItems(PORTFOLIO_ITEMS, 'Print & Photo Frames');
  assert.equal(frames.length, 1);
});
