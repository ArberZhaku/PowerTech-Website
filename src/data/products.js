// ─────────────────────────────────────────────────────────────────────────
// PowerTech product data
//
// This is the single source of truth for products shown across the site.
// Edit prices, specs, descriptions or availability here — no component
// needs to change. Values verified against the manufacturer's regional
// distributor listing are marked verified: true. Anything not yet
// confirmed by PowerTech is explicitly marked "Information to be confirmed."
// so nothing is ever silently invented.
// ─────────────────────────────────────────────────────────────────────────

import standardImg from '../assets/products/standard-zsp.jpg';
import premiumImg from '../assets/products/premium-zs.png';
import premiumTitaniumImg from '../assets/products/premium-zs-titanium.png';
import diamondImg from '../assets/products/diamond-zsx.png';
import diamondHyperImg from '../assets/products/diamond-zr-hyper.jpg';
import hydrolutionImg from '../assets/products/hydrolution-split12.webp';
import fdcw60Img from '../assets/products/fdcw60vnx.webp';
import fdcw71Img from '../assets/products/fdcw71vnx.webp';
import fdcw100Img from '../assets/products/fdcw100vnx.webp';
import scm45Img from '../assets/products/scm45-zsw.webp';
import scm50Img from '../assets/products/scm50-zsw.webp';
import parapetZswImg from '../assets/products/parapet-zsw.jpg';
import parapetZsxImg from '../assets/products/parapet-zsx.webp';

const TBC = 'Information to be confirmed';

export const categories = [
  { id: 'residential' },
  { id: 'heatpump' },
  { id: 'commercial' },
];

// Each "line" is a product family (Standard / Premium / Diamond / Diamond Hyper).
// Each line lists the capacities PowerTech carries. The flagship model in
// each line has full verified specs; sibling sizes carry the confirmed
// price where known, with specs to be confirmed until entered.
export const productLines = [
  {
    id: 'standard-zsp',
    category: 'residential',
    name: 'Standard SRK-ZSP',
    tagline: 'Reliable inverter comfort for everyday rooms',
    image: standardImg,
    energyClass: 'A++ / A+',
    badge: 'Entry Inverter',
    description:
      'The Standard line is PowerTech\'s entry point into Mitsubishi Heavy Industries inverter technology — dependable heating and cooling for bedrooms, offices and everyday living spaces, without paying for features you don\'t need.',
    models: [
      { size: '25', price: null, note: 'Currently unavailable', verified: true },
      {
        size: '35',
        model: 'SRK/SRC 35 ZSP-W',
        price: 54599,
        verified: true,
        specs: {
          cooling: '3.2 kW (0.9–3.7)',
          heating: '3.6 kW (1.0–4.6)',
          coolingConsumption: '0.910 kW',
          heatingConsumption: '0.930 kW',
          eerCop: '3.52 / 3.87',
          seerScop: '7.30 / 4.40',
          energyClass: 'A++ / A+',
          noiseCooling: '23 / 36 / 45 dB(A)',
          noiseHeating: '28 / 36 / 44 dB(A)',
          dimensionsIndoor: '267 × 783 × 210 mm',
          dimensionsOutdoor: '540 × 645(+57) × 275 mm',
          refrigerant: 'R32',
        },
      },
      { size: '45', model: 'SRK/SRC 45 ZSP-W', price: 75499, verified: true, specs: null },
      { size: '50', model: 'SRK/SRC 50 ZSP-W', price: 81390, priceSale: 69995.4, verified: true, specs: null },
    ],
  },
  {
    id: 'premium-zs',
    category: 'residential',
    name: 'Premium SRK-ZS',
    tagline: 'Quieter, sharper efficiency for daily use',
    image: premiumImg,
    energyClass: 'A++ / A++',
    badge: 'Most Popular',
    description:
      'The Premium line steps up efficiency and lowers noise further, with a refined cabinet finish. It is PowerTech\'s most requested range for apartments and family homes across North Macedonia.',
    models: [
      { size: '20', model: 'SRK/SRC 20 ZS-W', price: 55599, verified: true, specs: null },
      { size: '25', model: 'SRK/SRC 25 ZS-W', price: 60250, verified: true, specs: null },
      {
        size: '35',
        model: 'SRK/SRC 35 ZS-W',
        price: 69999,
        priceSale: 62999.1,
        verified: true,
        specs: {
          cooling: '3.5 kW (0.9–4.0)',
          heating: '4.0 kW (0.9–5.0)',
          coolingConsumption: '0.89 kW',
          heatingConsumption: '0.94 kW',
          eerCop: '3.93 / 4.26',
          seerScop: '8.40 / 4.70',
          energyClass: 'A++ / A++',
          noiseCooling: '19 / 26 / 30 / 40 dB(A)',
          noiseHeating: '19 / 25 / 36 / 41 dB(A)',
          dimensionsIndoor: '290 × 870 × 230 mm',
          dimensionsOutdoor: '540 × 780(+62) × 290 mm',
          refrigerant: 'R32',
        },
      },
      { size: '35T', model: 'SRK/SRC 35 ZS-WT (Titanium)', price: 75199, verified: true, specs: null, image: premiumTitaniumImg },
      { size: '50', model: 'SRK/SRC 50 ZS-W', price: 93699, priceSale: 84329.1, verified: true, specs: null },
      { size: '50T', model: 'SRK/SRC 50 ZS-WT (Titanium)', price: 99499, verified: true, specs: null, image: premiumTitaniumImg },
    ],
  },
  {
    id: 'diamond-zsx',
    category: 'residential',
    name: 'Diamond SRK-ZSX',
    tagline: 'Top-tier residential efficiency, A+++ heating and cooling',
    image: diamondImg,
    energyClass: 'A+++ / A+++',
    badge: 'Best Efficiency',
    description:
      'Diamond ZSX is Mitsubishi Heavy Industries\' highest residential efficiency class, engineered for homeowners who run their system for months at a time and want the lowest possible running cost.',
    models: [
      { size: '20', model: 'SRK/SRC 20 ZSX-W', price: 88390, verified: true, specs: null },
      { size: '25', model: 'SRK/SRC 25 ZSX-W', price: 98390, verified: true, specs: null },
      {
        size: '35',
        model: 'SRK/SRC 35 ZSX-W',
        price: 111250,
        verified: true,
        specs: {
          cooling: '3.5 kW (0.9–4.5)',
          heating: '4.3 kW (0.8–6.8)',
          coolingConsumption: '0.74 kW',
          heatingConsumption: '0.90 kW',
          eerCop: '4.73 / 4.78',
          seerScop: '9.50 / 5.10',
          energyClass: 'A+++ / A+++',
          noiseHeating: '19 / 26 / 35 / 43 dB(A)',
          dimensionsIndoor: '305 × 920 × 220 mm',
          dimensionsOutdoor: '640 × 800(+71) × 290 mm',
          refrigerant: 'R32',
        },
      },
      { size: '50', model: 'SRK/SRC 50 ZSX-W', price: 137500, verified: true, specs: null },
      { size: '60', model: 'SRK/SRC 60 ZSX-W', price: 142999, verified: true, specs: null },
    ],
  },
  {
    id: 'diamond-zr-hyper',
    category: 'residential',
    name: 'Diamond SRK-ZR Hyper Inverter',
    tagline: 'Full heating output down to extreme cold',
    image: diamondHyperImg,
    energyClass: 'A++ / A++',
    badge: 'Hyper Inverter',
    description:
      'The Hyper Inverter compressor in the ZR line keeps delivering heating capacity even when outdoor temperatures fall well below freezing — built for larger rooms and North Macedonia\'s continental winters.',
    models: [
      {
        size: '63',
        model: 'SRK/SRC 63 ZR-W',
        price: 119400,
        verified: true,
        specs: {
          cooling: '6.3 kW (1.2–7.4)',
          heating: '7.1 kW (0.8–9.3)',
          coolingConsumption: '1.63 kW',
          heatingConsumption: '1.64 kW',
          eerCop: '3.87 / 4.33',
          seerScop: '8.10 / 4.70',
          energyClass: 'A++ / A++',
          noiseCooling: '25 / 35 / 39 / 44 dB(A)',
          noiseHeating: '28 / 34 / 38 / 44 dB(A)',
          dimensionsIndoor: '339 × 1197 × 262 mm',
          dimensionsOutdoor: '640 × 800(+71) × 290 mm',
          refrigerant: 'R32',
        },
      },
      { size: '71', model: 'SRK/SRC 71 ZR-W', price: 151400, verified: true, specs: null },
      { size: '80', model: 'SRK/SRC 80 ZR-W', price: 185400, verified: true, specs: null },
      { size: '100', model: 'SRK/SRC 100 ZR-W', price: 205600, verified: true, specs: null },
    ],
  },
];

// Heat pumps: the reference distributor prices these per project (site survey
// required), so PowerTech does the same rather than inventing a number.
export const heatPumps = [
  { id: 'hydrolution-12', name: 'Hydrolution All-In-One Split 12', capacity: TBC, priceType: 'quote', image: hydrolutionImg },
  { id: 'fdcw60vnx', name: 'Split 8 kW Heating & Cooling — FDCW60VNX-A', capacity: '8 kW', priceType: 'quote', image: fdcw60Img },
  { id: 'fdcw71vnx', name: 'Split 9 kW Heating & Cooling — FDCW71VNX-W', capacity: '9 kW', priceType: 'quote', image: fdcw71Img },
  { id: 'fdcw100vnx', name: 'Split 12 kW Heating & Cooling — FDCW100VNX-A', capacity: '12 kW', priceType: 'quote', image: fdcw100Img },
];

// Multi-split outdoor condensing units — one outdoor unit feeding multiple
// indoor wall units. Prices not yet verified against the distributor listing,
// so these are marked accordingly rather than guessed.
export const multiSplitOutdoor = [
  { id: 'scm45-zsw', name: 'SCM 45 ZS-W', note: 'Outdoor unit for a two-room multi-split system', image: scm45Img },
  { id: 'scm50-zsw', name: 'SCM 50 ZS-W', note: 'Outdoor unit for a three-room multi-split system', image: scm50Img },
];

// Floor-standing (console / parapet) indoor units — a wall-mount alternative.
export const floorStanding = [
  { id: 'parapet-zsw', name: 'Floor-Standing Unit — ZS-W line', note: null, image: parapetZswImg },
  { id: 'parapet-zsx-50', name: 'Floor-Standing Unit — SRC 50 ZSX-W, Hyper Inverter', note: null, image: parapetZsxImg },
];

// Commercial system families — descriptive only; PowerTech confirms
// exact models and pricing per project after a site assessment.
export const commercialSystems = [
  {
    id: 'ceiling-cassette',
    name: 'Ceiling Cassette Units',
    description:
      'Even four-way air distribution built into a standard suspended ceiling grid — a discreet fit for offices, shops and restaurants.',
  },
  {
    id: 'ducted',
    name: 'Ducted Systems',
    description:
      'Concealed above the ceiling with capacities from roughly 4 to 25 kW, ducted units keep the room free of visible equipment.',
  },
  {
    id: 'ceiling-suspended',
    name: 'Ceiling Suspended Units',
    description:
      'Mounted directly to the ceiling for spaces without a drop ceiling, delivering strong, even airflow across open-plan rooms.',
  },
  {
    id: 'floor-standing',
    name: 'Floor Standing Units',
    description:
      'A floor-mounted alternative for spaces from about 7 to 14 kW where ceiling installation is impractical.',
  },
  {
    id: 'multisplit',
    name: 'Multisplit Systems',
    description:
      'Multiple indoor units of different types and capacities run from a single outdoor condenser — efficient for irregular or L-shaped spaces.',
  },
  {
    id: 'multizone',
    name: 'Multi-Zone Systems',
    description:
      'Up to four indoor units on one outdoor unit and one remote, so every room is controlled independently without extra outdoor hardware.',
  },
];

export function getAllFlagshipModels() {
  return productLines.map((line) => ({
    line,
    model: line.models.find((m) => m.specs) || line.models[0],
  }));
}

export function findLineById(id) {
  return productLines.find((l) => l.id === id);
}
