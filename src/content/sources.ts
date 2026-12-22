import type { Source } from './types';

// The brief's 14 numbered sources. Links verified 2026-12-20 (1–9) and carried from cleared/index.html (10–14); re-check before publishing.
export const sources: Source[] = [
  { id: 1, label: 'Canto, People Cost of Content (via The Drum)', url: 'https://www.thedrum.com/industry-insight/smart-content-management-could-save-marketing-teams-13-days-annually-staff-member' },
  { id: 2, label: 'Brandfolder, Digital Asset Management Report 2023', url: 'https://offers.smartsheet.com/2023-state-of-digital-asset-management-2023.html' },
  { id: 3, label: 'MediaValet, DAM Trends Report', url: 'https://www.mediavalet.com/resources/2024-dam-trends-report' },
  { id: 4, label: 'Cloudinary, DAM challenges guide (2024 survey)', url: 'https://cloudinary.com/guides/digital-asset-management/digital-asset-management-challenges' },
  { id: 5, label: 'CreativeX, Rethinking brand guidelines (Lucidpress figure)', url: 'https://webflow-1.creativex.com/blog/rethinking-brand-guidelines-a-creative-best-practice-framework' },
  { id: 6, label: 'Jockey case (Daily Mail, via Pitchmark)', url: 'https://www.mynewsdesk.com/sg/pitchmark/news/model-sues-jockey-for-below-the-belt-business-practices-334955' },
  { id: 7, label: 'Clairol case (Fox News)', url: 'https://www.foxnews.com/lifestyle/model-sues-clairol-brand-illegal-advertisement' },
  {
    id: 8, label: 'Pujols v. Rainbow Shops (PetaPixel, June 2026)', url: 'https://petapixel.com/2026/06/01/model-sues-fashion-brand-after-it-ai-generated-pictures-of-her/',
    also: [{ prefix: ', and the brand’s response', label: 'The Fashion Law', url: 'https://www.thefashionlaw.com/rainbow-says-existing-model-releases-already-cover-ai-generated-ads/' }],
  },
  { id: 9, label: 'RomperJack case (PPC Land, Nov 2026)', url: 'https://ppc.land/model-sues-romperjack-after-2021-photos-became-ai-generated-instagram-ads/' },
  {
    id: 10, label: 'European Commission, AI Act Article 50 and transparency guidelines', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai',
    also: [{ prefix: '; real-world examples', label: 'CMS Law', url: 'https://cms.law/en/gbr/legal-updates/eu-ai-act-transparency-real-world-examples' }],
  },
  { id: 11, label: 'Hyland, Enterprise Context Engine and Agent Mesh general availability (June 2026); Content Federation Service for SharePoint', url: 'https://www.hyland.com/en/products/nuxeo-platform' },
  { id: 12, label: 'DocuSign, MCP Server and Agreement Manager API', url: 'https://developers.docusign.com/' },
  { id: 13, label: 'Snowflake, managed MCP server documentation', url: 'https://docs.snowflake.com/' },
  {
    id: 14,
    label: 'Vendor product pages: Adobe, Bynder, Aprimo, CreativeX, Vidmob',
    url: 'https://business.adobe.com/products/experience-manager/assets/aem-assets.html',
    links: [
      { label: 'Adobe', url: 'https://business.adobe.com/products/experience-manager/assets/aem-assets.html' },
      { label: 'Bynder', url: 'https://www.bynder.com/en/' },
      { label: 'Aprimo', url: 'https://www.aprimo.com/' },
      { label: 'CreativeX', url: 'https://www.creativex.com/' },
      { label: 'Vidmob', url: 'https://vidmob.com/' },
    ],
  },
];
