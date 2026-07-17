import { Product, Bundle, Review } from './types';

export const products: Product[] = [
  {
    id: 'rose-quartz-cleanser',
    name: 'Rose Quartz Hydrating Cleanser',
    category: 'Cleanser',
    price: 24.00,
    originalPrice: 32.00,
    rating: 4.9,
    reviewsCount: 1420,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    description: 'A gentle, pH-balanced gel-to-milk cleanser infused with rose quartz extract, peony extract, and organic rosewater to cleanse deeply without stripping moisture.',
    features: [
      'Infused with genuine Rose Quartz mineral extract',
      'pH-balanced (5.5) to protect the natural skin barrier',
      'Melts away SPF, sebum, and stubborn makeup instantly',
      'Formulated with organic rose hydrosol and chamomile',
      'Vegan and Cruelty-Free certified formula'
    ],
    specs: {
      'Skin Type': 'All skin types, especially sensitive',
      'Key Ingredient': 'Rose Quartz Powder & Rosewater',
      'Texture': 'Luxurious gel-to-milk',
      'Volume': '150ml / 5.1 fl oz',
      'PH Level': '5.5 (Skin-neutral)'
    },
    isBestSeller: true,
    isDiscounted: true
  },
  {
    id: 'active-super-serum',
    name: 'Active Super Serum 2.0',
    category: 'Serum',
    price: 45.00,
    rating: 5.0,
    reviewsCount: 1890,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
    description: 'Our award-winning powerhouse serum combining multi-molecular hyaluronic acid, stabilized vitamin C, and niacinamide to lift, brighten, and plump for an instant, dewy glass-skin finish.',
    features: [
      '10% stabilized Niacinamide and 3% Vitamin C ester',
      'Triple-weight Hyaluronic Acid locks deep moisture',
      'Boosts natural radiance and evens hyperpigmentation',
      'Fast-absorbing, non-greasy water-gel texture',
      'Free from synthetic dyes, parabens, and sulfates'
    ],
    specs: {
      'Skin Type': 'Dull, dry, uneven texture',
      'Key Ingredient': 'Triple Hyaluronic Acid + Niacinamide',
      'Texture': 'Lightweight aqueous serum',
      'Volume': '50ml / 1.7 fl oz',
      'Scent': 'Subtle natural peony'
    },
    isBestSeller: true
  },
  {
    id: 'velvet-bounce-cream',
    name: 'Velvet Bounce Soufflé Cream',
    category: 'Cream',
    price: 38.00,
    originalPrice: 48.00,
    rating: 4.8,
    reviewsCount: 920,
    image: 'https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&w=600&q=80',
    description: 'An ultra-whipped moisturizer that feels like a soufflé. Packed with ceramides, vegan collagen, and peptide complexes to reinforce skin elasticity and lock in 72-hour moisture.',
    features: [
      'Whipped soufflé texture that absorbs instantly',
      'Formulated with 5-Ceramide complex (NP, AP, EOP, etc.)',
      'Vegan plant-derived collagen and matrix peptides',
      'Creates a smooth velvet-like canvas for makeup',
      'Sustainably sourced and recyclable jar packaging'
    ],
    specs: {
      'Skin Type': 'Dry, dehydrated, or maturing skin',
      'Key Ingredient': 'Ceramides & Plant Collagen',
      'Texture': 'Whipped luxurious cream',
      'Volume': '50ml / 1.7 oz',
      'Dermatologist Tested': 'Yes (Hypoallergenic)'
    },
    isDiscounted: true
  },
  {
    id: 'dewy-glow-tint',
    name: 'Dewy Glow Tinted Veil',
    category: 'Makeup',
    price: 29.00,
    rating: 4.7,
    reviewsCount: 650,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80',
    description: 'The ultimate skin-makeup hybrid. This lightweight tinted moisturizer adapts to your skin tone, blurring imperfections while bathing your face in a fresh, natural, sun-kissed glow.',
    features: [
      'Broad Spectrum SPF 30 mineral protection',
      'Adapts dynamically to standard skin tones',
      'Provides sheer, buildable, breathable coverage',
      'Infused with squalane and jojoba oil for continuous glow',
      'Smudge-proof and water-resistant finish'
    ],
    specs: {
      'Skin Type': 'All skin types',
      'Key Ingredient': 'Squalane, Jojoba & Zinc Oxide',
      'Texture': 'Sheer fluid tint',
      'Volume': '40ml / 1.35 fl oz',
      'SPF': 'Mineral SPF 30'
    },
    isNew: true
  },
  {
    id: 'peony-sleeping-mask',
    name: 'Peony Petal Sleeping Mask',
    category: 'Treatment',
    price: 35.00,
    rating: 4.9,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80',
    description: 'An overnight leave-on mask infused with real peony petals and slow-release retinol alternatives to smooth skin texture and brighten complexion while you sleep.',
    features: [
      'Overnight recovery formula with real Peony petals',
      'Bakuchiol (gentle plant retinol) reduces fine lines',
      'Deeply hydrates and plumps skin by morning',
      'Melatonin-inspired complex calms redness',
      'Pillow-safe, non-sticky gel formulation'
    ],
    specs: {
      'Skin Type': 'Stressed, dull, or fine lines',
      'Key Ingredient': 'Peony Extract & Bakuchiol',
      'Texture': 'Hydrating cushion-gel',
      'Volume': '80ml / 2.7 fl oz',
      'Application': 'PM Leave-on mask'
    },
    isNew: true
  },
  {
    id: 'lumiere-glow-stick',
    name: 'Lumière Highlight Stick',
    category: 'Makeup',
    price: 22.00,
    rating: 4.6,
    reviewsCount: 280,
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=80',
    description: 'A solid balm highlighter stick that delivers a sheer, translucent, glass-like sheen. Perfect for cheekbones, brow bones, and collarbones to catch the light beautifully.',
    features: [
      'Gives a wet, dewy glass-like finish without glitter',
      'Enriched with vitamin E and organic argan oil',
      'Convenient solid stick format for on-the-go touchups',
      'Blends effortlessly with fingertips or blender sponge',
      'Hypoallergenic and non-comedogenic formula'
    ],
    specs: {
      'Skin Type': 'All skin types',
      'Key Ingredient': 'Vitamin E & Argan Balm',
      'Texture': 'Smooth dewy balm',
      'Weight': '10g / 0.35 oz',
      'Finish': 'Decline-free dewy shine'
    }
  }
];

export const predefinedBundles: Bundle[] = [
  {
    id: 'bundle-glow-routine',
    name: 'The Ultimate Glow Routine',
    products: [
      products.find(p => p.id === 'rose-quartz-cleanser')!,
      products.find(p => p.id === 'active-super-serum')!,
      products.find(p => p.id === 'velvet-bounce-cream')!
    ],
    price: 89.00,
    originalPrice: 107.00,
    discountPercentage: 17,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80',
    description: 'The definitive 3-step signature routine for skin that glows like never before. Includes the Rose Quartz Hydrating Cleanser, the Active Super Serum, and the Velvet Bounce Soufflé Cream.'
  },
  {
    id: 'bundle-dewy-makeup',
    name: 'The Dewy Makeup Set',
    products: [
      products.find(p => p.id === 'dewy-glow-tint')!,
      products.find(p => p.id === 'lumiere-glow-stick')!
    ],
    price: 45.00,
    originalPrice: 51.00,
    discountPercentage: 12,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80',
    description: 'Enhance your natural radiance. The Dewy Glow Tinted Veil paired with our Lumière Highlight Stick for a sheer, dewy, filter-free makeup look.'
  },
  {
    id: 'bundle-night-recovery',
    name: 'Night Recovery Ritual',
    products: [
      products.find(p => p.id === 'peony-sleeping-mask')!,
      products.find(p => p.id === 'velvet-bounce-cream')!
    ],
    price: 65.00,
    originalPrice: 83.00,
    discountPercentage: 21,
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80',
    description: 'Wake up to luminous skin. This overnight recovery pack pairs our active-infused Peony Sleeping Mask with the Velvet Bounce Soufflé Cream.'
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'active-super-serum',
    userName: 'Audrey Sinclair',
    rating: 5,
    date: 'July 15, 2026',
    comment: 'This serum is literally magic in a bottle. My dull skin looks incredibly radiant and has that glass-like finish all day long. Best purchase ever!'
  },
  {
    id: 'rev-2',
    productId: 'rose-quartz-cleanser',
    userName: 'Chloe Fontaine',
    rating: 5,
    date: 'July 11, 2026',
    comment: 'Most cleansers make my dry skin feel tight, but the Rose Quartz gel leaves it soft, plump, and deeply hydrated. Plus, the light scent is so luxurious!'
  },
  {
    id: 'rev-3',
    productId: 'velvet-bounce-cream',
    userName: 'Naomi Campbell',
    rating: 5,
    date: 'July 04, 2026',
    comment: 'I can’t get over how airy and light the soufflé texture is. It locks in moisturizer beautifully, and works perfectly as a primer under my tinted veil!'
  }
];
