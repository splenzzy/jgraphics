import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildServiceWhatsAppUrl,
  buildWhatsAppUrl,
  detectProductionLineTitle,
  filterPortfolioItems,
  getWorksForProductionLine,
  isVideoItem,
} from './whatsapp';
import { BRAND_INFO, PORTFOLIO_ITEMS, PRODUCTION_VIDEOS, SERVICES } from '../data/studioData';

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
  assert.equal(all.length, 78);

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
  assert.equal(pouchWorks.length, 6);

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

  const visitingCardWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Visiting Cards & Letterheads',
    SERVICES
  );
  assert.equal(visitingCardWorks.length, 7);

  const stickerApparelWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Custom Stickers & Labels',
    SERVICES
  );
  assert.equal(stickerApparelWorks.length, 9);

  const bulkPrintWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Custom Studio Production & Bulk Print Runs',
    SERVICES
  );
  assert.equal(bulkPrintWorks.length, 8);

  const posterWorks = getWorksForProductionLine(
    PORTFOLIO_ITEMS,
    'Posters, Flyers & Banners',
    SERVICES
  );
  assert.equal(posterWorks.length, 9);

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

  const inferredStationery = detectProductionLineTitle(
    {
      id: 'sample-stationery',
      title: 'Corporate Stationery & Calling Card Kit',
      subtitle: 'A4 Letterhead, Envelopes & Branded Mug Pack',
      category: 'Print & Photo Frames',
      serviceCategory: 'Print',
      mediaType: 'image',
      image: '/stationery.jpg',
      alt: 'Sample stationery',
      specs: '100gsm letterhead & 350gsm visiting cards',
    },
    SERVICES
  );
  assert.equal(inferredStationery, 'Visiting Cards & Letterheads');

  const inferredPackaging = detectProductionLineTitle(
    {
      id: 'sample-kraft-box',
      title: 'Die-Cut Kraft Spice Box & Stand-Up Pouches',
      subtitle: 'Retail Barrier Packaging',
      category: 'Packaging & Bags',
      serviceCategory: 'Packaging',
      mediaType: 'image',
      image: '/box.jpg',
      alt: 'Sample packaging box',
      specs: '350gsm kraft folding carton with clear window',
    },
    SERVICES
  );
  assert.equal(inferredPackaging, 'Product Packaging & Pouches');
});

test('PRODUCTION_VIDEOS exposes all unique studio MP4 clips with valid service categories', () => {
  assert.equal(PRODUCTION_VIDEOS.length, 14);
  assert.ok(PRODUCTION_VIDEOS.every((clip) => isVideoItem(clip)));
  assert.ok(PRODUCTION_VIDEOS.every((clip) => clip.video?.startsWith('/portfolio/') && clip.video?.endsWith('.mp4')));
  assert.ok(PRODUCTION_VIDEOS.every((clip) => SERVICES.some((s) => s.title === clip.serviceCategory)));
});

test('PORTFOLIO_ITEMS all define descriptive alt text and existing local media files', () => {
  assert.ok(PORTFOLIO_ITEMS.length > 0);
  const rootDir = process.cwd();
  for (const item of PORTFOLIO_ITEMS) {
    assert.equal(typeof item.alt, 'string');
    assert.ok(
      item.alt.trim().length >= 15,
      `Expected descriptive alt text (>= 15 chars) for portfolio item ${item.id}`
    );
    if (item.image) {
      assert.ok(
        fs.existsSync(path.join(rootDir, 'public', item.image.slice(1))),
        `Expected image asset to exist on disk for ${item.id}: ${item.image}`
      );
    }
  }
});

test('SEO assets (robots.txt, sitemap.xml, index.html metadata and JSON-LD) and brand logo are valid', () => {
  const rootDir = process.cwd();
  assert.equal(BRAND_INFO.logoPath, '/assets/aistudio/1796261775379_2_0663a357.png');
  assert.ok(fs.existsSync(path.join(rootDir, 'public', BRAND_INFO.logoPath.slice(1))));

  const robotsTxt = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf8');
  assert.match(robotsTxt, /User-agent:\s*\*/);
  assert.match(robotsTxt, /Allow:\s*\//);
  assert.match(robotsTxt, /Sitemap:\s*https:\/\/jgraphics\.vercel\.app\/sitemap\.xml/);

  const sitemapXml = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf8');
  assert.match(sitemapXml, /<loc>https:\/\/jgraphics\.vercel\.app\/<\/loc>/);
  assert.match(sitemapXml, /<changefreq>weekly<\/changefreq>/);
  assert.match(sitemapXml, /<priority>1\.0<\/priority>/);

  const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  assert.match(indexHtml, /<title>J Graphics — Commercial Print, Packaging &amp; 3D Signage<\/title>/);
  assert.match(indexHtml, /<link rel="canonical" href="https:\/\/jgraphics\.vercel\.app\/" \/>/);
  assert.match(indexHtml, /rel="icon"[\s\S]*1796261775379_2_0663a357\.png/);
  assert.match(indexHtml, /property="og:image"[\s\S]*https:\/\/jgraphics\.vercel\.app\/portfolio\//);
  assert.match(indexHtml, /name="twitter:card" content="summary_large_image"/);

  const jsonLdMatch = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(jsonLdMatch, 'Expected JSON-LD script in index.html');
  const schema = JSON.parse(jsonLdMatch[1]);
  assert.deepEqual(schema['@type'], ['LocalBusiness', 'ProfessionalService']);
  assert.equal(schema.name, 'J Graphics');
  assert.equal(schema.url, 'https://jgraphics.vercel.app/');
  assert.equal(schema.logo, 'https://jgraphics.vercel.app/assets/aistudio/1796261775379_2_0663a357.png');
  assert.equal(schema.address?.addressLocality, 'Suleja');
  assert.equal(schema.address?.addressRegion, 'Niger State');
  assert.equal(schema.address?.addressCountry, 'NG');
});
