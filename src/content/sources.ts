import type { Source } from './types';

// Verified 2026-12-20 by web search. Re-check every link before publishing (plan Task 11).
export const sources: Source[] = [
  { id: 1, label: 'Canto, People Cost of Content (via The Drum)', url: 'https://www.thedrum.com/industry-insight/smart-content-management-could-save-marketing-teams-13-days-annually-staff-member' },
  { id: 2, label: 'Brandfolder, Digital Asset Management Report 2023', url: 'https://offers.smartsheet.com/2023-state-of-digital-asset-management-2023.html' },
  { id: 3, label: 'MediaValet, DAM Trends Report', url: 'https://www.mediavalet.com/resources/2024-dam-trends-report' },
  { id: 4, label: 'Cloudinary, DAM challenges guide (2024 survey)', url: 'https://cloudinary.com/guides/digital-asset-management/digital-asset-management-challenges' },
  { id: 5, label: 'CreativeX, Rethinking brand guidelines (Lucidpress figure)', url: 'https://webflow-1.creativex.com/blog/rethinking-brand-guidelines-a-creative-best-practice-framework' },
  { id: 6, label: 'Jockey case (Daily Mail, via Pitchmark)', url: 'https://www.mynewsdesk.com/sg/pitchmark/news/model-sues-jockey-for-below-the-belt-business-practices-334955' },
  { id: 7, label: 'Clairol case (Fox News)', url: 'https://www.foxnews.com/lifestyle/model-sues-clairol-brand-illegal-advertisement' },
  { id: 8, label: 'Pujols v. Rainbow Shops (PetaPixel, June 2026)', url: 'https://petapixel.com/2026/06/01/model-sues-fashion-brand-after-it-ai-generated-pictures-of-her/' },
  { id: 9, label: 'RomperJack case (PPC Land, Nov 2026)', url: 'https://ppc.land/model-sues-romperjack-after-2021-photos-became-ai-generated-instagram-ads/' },
  { id: 10, label: 'CMS Law, EU AI Act Article 50', url: 'https://cms.law/en/gbr/legal-updates/eu-ai-act-transparency-real-world-examples' },
  {
    id: 11,
    label: 'Vendor product pages: Hyland, Adobe, Bynder, Aprimo, Snowflake, CreativeX, Vidmob',
    url: 'https://www.hyland.com/en/products/nuxeo-platform',
    links: [
      { label: 'Hyland', url: 'https://www.hyland.com/en/products/nuxeo-platform' },
      { label: 'Adobe', url: 'https://business.adobe.com/products/experience-manager/assets/aem-assets.html' },
      { label: 'Bynder', url: 'https://www.bynder.com/en/' },
      { label: 'Aprimo', url: 'https://www.aprimo.com/' },
      { label: 'Snowflake', url: 'https://www.snowflake.com/en/product/features/cortex/' },
      { label: 'CreativeX', url: 'https://www.creativex.com/' },
      { label: 'Vidmob', url: 'https://vidmob.com/' },
    ],
  },
  { id: 12, label: 'Rainbow says existing model releases already cover AI-generated ads (The Fashion Law)', url: 'https://www.thefashionlaw.com/rainbow-says-existing-model-releases-already-cover-ai-generated-ads/' },
];
