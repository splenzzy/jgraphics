import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildServiceWhatsAppUrl,
  buildWhatsAppUrl,
  detectProductionLineTitle,
  filterPortfolioItems,
  getWorksForProductionLine,
  isVideoItem,
} from './whatsapp';
import { PORTFOLIO_ITEMS, PRODUCTION_VIDEOS, SERVICES } from '../data/studioData';

test('buildWhatsAppUrl generates properly encoded wa.me URL with or without message', () => {
  assert.equal(buildWhatsAppUrl('2348122565418'), 'https://wa.me/2348122565418');
  assert.equal(
    buildWhatsAppUrl('2348122565418', 'Hello J Graphics!'),
    'https://wa.me/2348122565418?text=Hello%20J%20Graphics!'
  );
});

test('buildServiceWhatsAppUrl includes service name and optional project title', () => {
  const url = buildServiceWhatsAppUrl(
    '2348122565418',
    '3D Signage & LED Wall Signs',
    '3D Acrylic & LED Wall Sign'
  );
  assert.ok(url.startsWith('https://wa.me/2348122565418?text='));
  assert.match(decodeURIComponent(url), /book/i);
  assert.match(decodeURIComponent(url), /3D Signage & LED Wall Signs/);
  assert.match(decodeURIComponent(url), /3D Acrylic & LED Wall Sign/);
});

test('filterPortfolioItems returns all items for All Work and filters specific categories', () => {
  const all = filterPortfolioItems(PORTFOLIO_ITEMS, 'All Work');
  assert.equal(all.length, 41);

  const signage = filterPortfolioItems(PORTFOLIO_ITEMS, '3D & LED Signage');
  assert.equal(signage.length, 9);
  assert.ok(signage.every((item) => item.category === '3D & LED Signage'));
});

test('getWorksForProductionLine groups every delivered work under its matching production line', () => {
  const signageWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    '3D Signage & LED Wall Signs',
    SERVICES
  );
  assert.equal(signageWorks.length, 9);

  const pouchWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Product Packaging & Pouches',
    SERVICES
  );
  assert.equal(pouchWorks.length, 1);

  const bagWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Luxury Paper & Gift Bags',
    SERVICES
  );
  assert.equal(bagWorks.length, 4);

  const giftWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Custom Tumblers, Mugs & Gifts',
    SERVICES
  );
  assert.equal(giftWorks.length, 11);

  const programWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Wedding & Event Programs',
    SERVICES
  );
  assert.equal(programWorks.length, 4);

  const boardWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Frameless Photo Boards',
    SERVICES
  );
  assert.equal(boardWorks.length, 11);

  const stickerApparelWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Custom Stickers & Labels',
    SERVICES
  );
  assert.equal(stickerApparelWorks.length, 1);

  const totalGrouped = SERVICES.reduce(
    (sum, s) => sum + getWorksForProductionLine(PORTFOLIO_ITEMS, s.title, SERVICES).length,
    0
  );
  assert.equal(totalGrouped, PORTFOLIO_ITEMS.length);
});

test('detectProductionLineTitle infers matching line from keywords when serviceCategory is generic', () => {
  const inferred = detectProductionLineTitle(
    {
      id: 'sample-flyer',
      title: 'Grand Opening A5 Promotional Flyers',
      subtitle: 'Lagos Retail Launch',
      category: 'Print & Photo Frames',
      serviceCategory: 'Print',
      mediaType: 'image',
      image: '/example.jpg',
      alt: 'Sample flyer',
      specs: '150gsm art paper',
    },
    SERVICES
  );
  assert.equal(inferred, 'Posters, Flyers & Banners');
});

test('PRODUCTION_VIDEOS exposes all unique studio MP4 clips with valid service categories', () => {
  assert.equal(PRODUCTION_VIDEOS.length, 14);
  assert.ok(PRODUCTION_VIDEOS.every((clip) => isVideoItem(clip)));
  assert.ok(PRODUCTION_VIDEOS.every((clip) => clip.video?.startsWith('/portfolio/') && clip.video?.endsWith('.mp4')));
  assert.ok(PRODUCTION_VIDEOS.every((clip) => SERVICES.some((s) => s.title === clip.serviceCategory)));
});
