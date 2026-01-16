
import { Yacht, Experience } from './types';

export const FEATURED_YACHTS: Yacht[] = [
  {
    id: '1',
    name: 'The Midnight Solace',
    model: 'Vanquish V55',
    price: 450,
    guests: 12,
    length: 55,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbeVbQebeBUIh_FU3bQojRPz4iSq5TeuFAYNE3zLy_nFJ_HjhjyEFMFZif2gaLwufGckllzqGDNburPJO1KqiZ5BDYUbCYfpC9tlcXJPME83c79lUJEBhgfIFKiiNP_opPGkaHfsfeII3ucpYaksErscJ8oonN5Z2pkeBHz9Rm8mAsrb_NckGDrvNiYzxWsuqw-VEolrKB49dXJrTYs7vgUolKlfPIxdt_xzX2GzOgwrFvJmLOD8IkmcCpkCiqTm-S2AuROSuabdIf',
    features: ['Wi-Fi', 'Sound System'],
    status: 'Popular'
  },
  {
    id: '2',
    name: 'Azure Horizon',
    model: 'Sunseeker 76',
    price: 620,
    guests: 20,
    length: 76,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYw_hobt2ELEVBfdOAiKNb9r_UpdEjbXbNwvcYJYmYSEGkzGEpEspa-MtRLGRgayv-S2jE8fkAwgRnFgGnH_nn8BY18kWAfVH0lBN2O6chwjt8i0L1uBcfMwHeGou84L_0nw-5zrpwnqLm-aRTyk6OpUlHqPDF_MShiIaOBRH_yDqnUZGekTjNB2sBzv2ukWJxhBOBxnJ8npucGwm92Exc9Dk3_JyajkOAhjaR6ep_-SG_3AFa0lTwwpVZcmvlNXeWsXSjeKKWt0TB',
    features: ['Open Bar', 'Jacuzzi'],
    status: 'Available Tonight'
  },
  {
    id: '3',
    name: 'The Neon Dream',
    model: 'Vanquish V45',
    price: 450,
    guests: 12,
    length: 45,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABqQQNkl29WTBHdhsP8vsK6jkim-vJjLRRIEk8RQnfI1uCKreAHPDTlLUCk3eJXCJZt_MrFGlXeYAfIvkY1CnvyOZit2cT4fE8y4Dfcl5FHVIVvaJij-Tq-togkM31WYvtT8zUzP2j2FrkBo7GXUNEtJrOTrJcguJQ70EBnVGaBkoLKY34ZUzVszR_SiWuW_l9Ud0gFw8WHnEhkVrZ9hI8MCtu8tKIzFXeXm_JVeJAoCS3-tcneNm1OQ0tFrry8VyfAwRPQL97UTTZ',
    features: ['Wi-Fi', 'DJ Booth']
  }
];

export const VIBE_EXPERIENCES: Experience[] = [
  {
    id: 'v1',
    title: 'Sandbar Parties',
    subtitle: 'Haiku & Nixon',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBr28W7TQF06zsJgcMvdx2VonMX9YO0eu-gkVQ0dFapYwTR9NYXRchyIDffF0mK96LR-aI1fEWjeRP0V038hl-DLtZdBev7DQMty1gVzJMwGg0BmFyBp_9APQCT6nWJUtw5_Ly4B5vz04_FnzxEjkoi8lS7dItfnlOa0eqjaEu7WQ39cg65tiVjB_1fJLerXlErulBM40ObcPurhURG4qSVCgSAZLTgrq_fXYUU3xRKBql-gTGSj-ZWE0XWfNI3H9ScGfJ96ByYQIbT',
    type: 'large'
  },
  {
    id: 'v2',
    title: 'Sunset Cruises',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJAQR8x4BTbZgJ6Zj-YMms3Gdm019U7kKyZGss6OX0pCyHSiXY9rtf8EA-O_cDznc1jPEIknprk-w26oP5P2Sd4d2PAi009LKglUit-6YWySGdjyVBjjcn1zwgVqdT5FOWABeHV4k-XzyofBubQ2AiLr7h9bWdjxdnS7ewjpquR4Ho1egQZBZDKZYKW2sykAL9GCNNNJF0ngn8LC6-w5udvxIPHgIGPTOPLc-SGvwps3C6ea9vZ_6n98SAEz6fCX5uvGKumpzFVlLE',
    type: 'small'
  },
  {
    id: 'v3',
    title: 'Celebrity Tours',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUkADbKRki_UMG1TKdRpFizGb0MEeLVcccE5OELz8NRjEdlwl2eQqfkBkvRC4B9fuR39ozbyVjqTD-jUdiVCNnuBTgRKQIy8m7ZkI5FvQWm30UgqWg6-gmqsJ11nRIyxWT0kZESxdDj2lkt7rUBFu0cNxaDb5wei913pfj-xGpLSTUnX6Vfan7Q3LyzkdezSH1wUT8CAyYgz5PiAATn2Ie8wKI5KHf5LuW5AXTKmw9GVRFTAF8kvAVDyEbdP3jejCuGCk6Rq9tgf0X',
    type: 'small'
  }
];
