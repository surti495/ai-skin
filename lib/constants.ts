export const skinConcerns = [
  { id: 'wrinkles', label: 'Wrinkles', icon: '👵' },
  { id: 'acne', label: 'Acne & Pimples', icon: '🔴' },
  { id: 'oiliness', label: 'Oiliness', icon: '🛢️' },
  { id: 'dryness', label: 'Dryness', icon: '🏜️' },
  { id: 'pores', label: 'Enlarged Pores', icon: '🕳️' },
  { id: 'redness', label: 'Redness', icon: '🔴' },
  { id: 'dark_spots', label: 'Dark Spots', icon: '⚫' },
  { id: 'texture', label: 'Uneven Texture', icon: '🌄' },
] as const

export const skinTypes = [
  { id: 'oily', label: 'Oily', description: 'Excess sebum production' },
  { id: 'dry', label: 'Dry', description: 'Lacks moisture' },
  { id: 'combination', label: 'Combination', description: 'Both oily and dry areas' },
  { id: 'normal', label: 'Normal', description: 'Well-balanced skin' },
  { id: 'sensitive', label: 'Sensitive', description: 'Easily irritated' },
  { id: 'acne-prone', label: 'Acne-Prone', description: 'Prone to breakouts' },
] as const

export const productCategories = [
  'All',
  'Cleansers',
  'Moisturizers',
  'Serums',
  'Sunscreen',
  'Masks',
  'Toners',
  'Exfoliators',
  'Eye Creams',
  'Treatments',
] as const