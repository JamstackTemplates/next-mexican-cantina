import config from '../site.config.json' with { type: 'json' };
import { parseOpeningSchedule, toMinutes, type DayHours, type HappyHourTimes } from '../lib/hours.ts';

// ---------------------------------------------------------------------------------------------
// Happy hour: the edit you'll make most often, so it lives at the top.
// `deals` point at a menu item id (from content/menu.ts) with its happy-hour price, or are a short
// label with an optional price. The menu shows each item's happy-hour price beside its normal one.
// ---------------------------------------------------------------------------------------------
const configuredHappyHour: HappyHour = {
  days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  starts: '16:00',
  ends: '18:00',
  deals: [
    { item: 'margarita-de-la-casa', size: 'Glass', price: 7 },
    { item: 'agua-de-jamaica', size: 'Glass', price: 3 },
    { item: 'al-pastor', size: 'Taco', price: 3 },
    { item: 'guacamole', price: 9 },
    { label: '$2 off draft cerveza' },
    { label: 'Half-price chips and salsa' },
  ],
};

export type HappyHourDeal =
  /** A menu item at a happy-hour price. `size` picks which size (e.g. "Glass") when the item has several. */
  | { item: string; size?: string; price: number }
  /** A short line such as "$2 off draft cerveza", with an optional price. */
  | { label: string; price?: number };

export interface HappyHour extends HappyHourTimes {
  deals: HappyHourDeal[];
}

export interface Amenity {
  /** Icon name from components/icons.tsx. */
  icon: 'walk-in' | 'group' | 'kids' | 'leaf' | 'glass' | 'access' | 'patio';
  title: string;
  detail: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  /** Absolute https:// URL. Entries with an empty URL are not rendered. */
  url: string;
}

export interface Cantina {
  name: string;
  /** Short line under the name on the home page. */
  tagline: string;
  /** One or two sentences: the first thing visitors read. */
  introduction: string;
  /** Home page story paragraphs: the family, the recipes and the morning salsas. */
  story: string[];
  /** 3–4 short points beside the story, e.g. "Tortillas pressed to order". */
  points: { title: string; detail: string }[];
  /** Public contact address. Choose an address you are happy to publish. */
  email: string;
  /** Public phone number as written for people. */
  phone: string;
  address: {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    /** ISO 3166-1 alpha-2, e.g. "US". */
    country: string;
  };
  /** How to find you: parking, transit, step-free access. */
  directions: string[];
  /**
   * Every day of the week, Monday first, with its services in local time (the time zone is `timeZone`
   * in site.config.json). `services: []` means closed all day.
   */
  hours: DayHours[];
  /** Optional one-off notice such as holiday hours. Set to '' to hide it. */
  notice: string;
  amenities: Amenity[];
  /** Group tables, birthdays and catering: the home page "Celebrations" band. */
  celebrations: { title: string; detail: string }[];
  faqs: Faq[];
  /** Public profiles. Leave `url` empty to hide an entry. */
  links: SocialLink[];
}

export const headline: string = "Cantina Papel Picado";
export const introduction: string = "A family-run cantina on Main Plaza. Tortillas pressed to order, salsas made every morning, and a happy hour that brings the whole street in after work.";
export const publicEmail: string = "hello@example.com";
export const publicPhone: string = "(210) 555-0164";
// Street, city, region, postal code and country, with a newline between fields.
export const postalAddress = "Main Plaza, 115 N Main Ave\nSan Antonio\nTX\n78205\nUS";
const [street = '', locality = '', region = '', postalCode = '', country = ''] = postalAddress.split('\n');
export const mapAddress = [street, locality, [region, postalCode].filter(Boolean).join(' '), country].filter(Boolean).join(', ');

// List each service with its weekday code. A day with no entries is closed.
export const openingSchedule = "Tu 11:00–15:00; Tu 16:00–22:00; We 11:00–15:00; We 16:00–22:00; Th 11:00–15:00; Th 16:00–22:00; Fr 11:00–15:00; Fr 16:00–23:00; Sa 11:00–23:00; Su 11:00–21:00";
const hours = parseOpeningSchedule(openingSchedule);

export const happyHour: HappyHour = {
  ...configuredHappyHour,
  days: configuredHappyHour.days.filter(day => hours.find(entry => entry.day === day)?.services.some(
    service => toMinutes(service.opens) <= toMinutes(configuredHappyHour.starts) &&
      toMinutes(configuredHappyHour.ends) <= toMinutes(service.closes),
  )),
};

export const cantina: Cantina = {
  name: config.name,
  tagline: 'Tacos · platos · bebidas · on the plaza',
  introduction,
  story: [
    'The recipes started in an abuela’s kitchen: a mole that takes two days, a pozole for Fridays and a salsa verde that every grandchild learned to make before they could reach the stove. When the family opened the cantina, those recipes came with them, written on index cards that still hang by the line.',
    'Every morning starts the same way. Tomatillos and chiles go on the comal before the doors open, the salsas are ground fresh for the day, and the masa is pressed into tortillas a few at a time, so the ones on your plate were made minutes ago.',
  ],
  points: [
    { title: 'Salsas every morning', detail: 'Five salsas, roasted and ground fresh before we open.' },
    { title: 'Tortillas pressed in house', detail: 'Corn masa pressed to order, a few at a time.' },
    { title: 'Family recipes', detail: 'Mole, pozole and barbacoa the way they were taught to us.' },
    { title: 'Mild to very hot', detail: 'Every dish shows its heat. Ask and we’ll make it milder.' },
  ],
  email: publicEmail,
  phone: publicPhone,
  address: { street, locality, region, postalCode, country },
  directions: [
    'VIA buses stop on Commerce Street and Dolorosa Street, a minute’s walk from the plaza.',
    'A ten-minute walk from the River Walk: take the stairs up at Commerce Street and head west.',
    'Paid parking in the garages on Dolorosa Street and at Market Square; metered parking around the plaza.',
    'Step-free entrance from the plaza and an accessible restroom.',
  ],
  hours,
  notice: '',
  amenities: [
    { icon: 'walk-in', title: 'Walk-ins welcome', detail: 'No booking needed. Groups of 8 or more, send us a note first.' },
    { icon: 'kids', title: 'Kids welcome', detail: 'High chairs, a kids’ plate and crayons for the paper tablecloths.' },
    { icon: 'patio', title: 'Plaza patio', detail: 'Tables outside under the lights when the weather’s good.' },
    { icon: 'access', title: 'Step-free', detail: 'Level entrance from the plaza and an accessible restroom.' },
  ],
  celebrations: [
    { title: 'Group tables', detail: 'Long tables for 8 to 30, with family-style platters to share.' },
    { title: 'Birthdays', detail: 'Bring the cake, or let us bring out tres leches with a candle.' },
    { title: 'Catering', detail: 'Taco bars, trays of enchiladas and aguas frescas by the jug.' },
  ],
  faqs: [
    {
      question: 'Do you take reservations?',
      answer: 'We’re walk-in only, and tables turn quickly. For groups of 8 or more, send us a message through the Contact page a few days ahead and we’ll do our best to set up a long table.',
    },
    {
      question: 'Is there happy hour every day?',
      answer: happyHour.days.length
        ? 'See the happy-hour board for the days and times. The offers are available at the bar and on the patio.'
        : 'Ask us about current offers when you visit.',
    },
    {
      question: 'Do you have vegetarian and vegan options?',
      answer: 'Yes. The menu marks every vegetarian and vegan dish, including the guacamole, the mushroom and cauliflower al pastor tacos and the calabacitas. Our beans are cooked without lard, and the aguas frescas are dairy-free.',
    },
    {
      question: 'Is the food gluten-free?',
      answer: 'Corn tortillas, most salsas and many dishes are made with gluten-free ingredients, and the menu marks them. We share one kitchen and one fryer with flour tortillas and battered fish, so we can’t promise anything is free from traces of gluten.',
    },
    {
      question: 'How spicy is it? Can I have it milder?',
      answer: 'Every dish shows its heat from zero to three chillies. Most of the heat is in the salsas, which you add yourself, and the kitchen can make most dishes milder if you ask.',
    },
    {
      question: 'Are kids welcome?',
      answer: 'Always. We have high chairs, a kids’ plate of a quesadilla or two small tacos with rice and beans, and crayons for the paper tablecloths.',
    },
    {
      question: 'Do you cater?',
      answer: 'Yes, for offices, birthdays and family parties: taco bars, trays of enchiladas, salsas and aguas frescas by the jug. Send us the date, the number of guests and any allergies through the Contact page and we’ll reply with what we can do.',
    },
  ],
  links: [
    // Add your public profiles. Entries with an empty URL are hidden, so no dead links ship.
    { label: 'Instagram', url: '' },
    { label: 'Google Maps', url: '' },
  ],
};

/** Profile links that have a URL. */
export const publicLinks = cantina.links.filter(link => link.url.trim() !== '');

/** Whether the home page has location or hours information to link to. */
export const hasVisitDetails = Boolean(mapAddress || cantina.hours.length || cantina.notice);

/** A tel: link for the public phone number, or an empty string. */
export function telHref(phone = cantina.phone): string {
  return phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : '';
}
