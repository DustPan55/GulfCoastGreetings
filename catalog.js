/* Gulf Coast Greetings catalog.
   Edit this file to add, remove, or reprice baskets; the shop renders from it.
   - Products display cheapest first within each category (sorted automatically).
   - photos: shown in the swipe carousel; the contents list is always the last slide.
     gallery: false on a photo keeps it off the Gallery page (used for empty-basket and item close-ups).
   - material: 'hyacinth', 'cotton', or 'bushel' puts a realtor basket under that tab (no material = All baskets only).
   - champagne: true shows the "champagne not included" note.
   - wrap: false hides the cellophane wrap add-on for that basket.
   - capri: true offers the Capri Sun add-on (one per bag) on that product.
   - minQty on a category: the cart won't check out until that many items from the category are in it.
   - placeholder: true marks a stand-in entry until the real basket details arrive. */
window.GCG_CATALOG = {
  categories: [
    { id: 'vacation', label: 'Vacation Rental Welcome Bags', minQty: 5, minNote: 'Minimum order of 5 welcome bags (sizes can be mixed)',
      blurb: 'Ready-to-go welcome bags stocked with Texas finds, finished with a customized card and your logo on the front.' },
    { id: 'test', label: 'Test Order' },   /* only on test-order.html (not linked); remove after the live checkout test */
    { id: 'realtor', label: 'Realtor Closing Gifts',
      blurb: 'The Finishing Touch of Coastal Charm — Every basket is thoughtfully finished with coastal-inspired accents and charming little details that make each gift feel extra special.' }
  ],

  wrapAddon: { label: 'Cellophane wrap with Tulle and raffia', price: 5 },
  capriAddon: { label: 'Capri Sun', price: 0.75 },

  salesTaxPct: 8.25,

  /* Extra photos for the Gallery page (product photos are added automatically). */
  gallery: [
    { src: 'assets/gallery/cellophane-1.webp', alt: 'Cotton rope basket in cellophane wrap with tulle and raffia' },
    { src: 'assets/gallery/cellophane-2.webp', alt: 'Water hyacinth basket in cellophane wrap with tulle and raffia' },
    { src: 'assets/gallery/cellophane-3.webp', alt: 'Basket with champagne in cellophane wrap with tulle and raffia' },
    { src: 'assets/gallery/cellophane-4.webp', alt: 'Dark water hyacinth basket in cellophane wrap with tulle and raffia' }
  ],

  products: [
    { id: 'test-1', category: 'test', wrap: false, name: 'Checkout Test Item', price: 1,
      photos: [{ src: 'assets/logo.webp', alt: 'Gulf Coast Greetings logo', fit: 'contain', gallery: false }],
      items: [['Live checkout test (refund afterwards)', '✓']] },
    {
      id: 'vr-small', category: 'vacation', wrap: false, capri: true, name: 'Small Welcome Bag', price: 25,
      size: '8 × 4.75 × 10 · White Kraft',
      photos: [
        { src: 'assets/welcome-bags/small-1.webp', alt: 'Small welcome bag with your logo and everything that comes inside' },
        { src: 'assets/welcome-bags/small-2.webp', alt: 'Savory crackers', gallery: false },
        { src: 'assets/welcome-bags/small-3.webp', alt: 'Peppermint taffy', gallery: false },
        { src: 'assets/welcome-bags/small-4.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/welcome-bags/small-5-caramel.webp', alt: 'Deanan Gourmet caramel popcorn', gallery: false },
        { src: 'assets/welcome-bags/small-6.webp', alt: 'Two 8 oz waters', gallery: false },
        { src: 'assets/welcome-bags/small-7.webp', alt: 'Two neoprene koozies with your logo', gallery: false }
      ],
      items: [['Savory crackers', '3 oz'], ['Peppermint', '2 oz'], ['Coffee', '1.75 oz'], ['Caramel popcorn', '1.5 oz'], ['Water', '2 × 8 oz'], ['Neoprene koozies with your custom logo', '2'], ['Card with your business info', '✓']]
    },
    {
      id: 'vr-medium', category: 'vacation', wrap: false, capri: true, name: 'Medium Welcome Bag', price: 35,
      size: '10 × 5 × 13 · White Kraft',
      photos: [
        { src: 'assets/welcome-bags/medium-1.webp', alt: 'Medium welcome bag with your logo and everything that comes inside' },
        { src: 'assets/welcome-bags/medium-2.webp', alt: 'Savory crackers', gallery: false },
        { src: 'assets/welcome-bags/medium-3.webp', alt: 'Peppermint taffy', gallery: false },
        { src: 'assets/welcome-bags/medium-4.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/welcome-bags/medium-5.webp', alt: 'Deanan Gourmet popcorn', gallery: false },
        { src: 'assets/welcome-bags/medium-6.webp', alt: 'Two 16 oz waters', gallery: false },
        { src: 'assets/welcome-bags/medium-7.webp', alt: 'Four neoprene koozies with your logo', gallery: false }
      ],
      items: [['Savory crackers', '6 oz'], ['Peppermint', '4 oz'], ['Coffee', '3.5 oz'], ['Popcorn', '2.6 oz'], ['Water', '2 × 16 oz'], ['Neoprene koozies with your custom logo', '4'], ['Card with your business info', '✓']]
    },
    {
      id: 'vr-large', category: 'vacation', wrap: false, capri: true, name: 'Large Welcome Bag', price: 50,
      size: '16 × 6 × 12 · Navy & White Laminate',
      photos: [
        { src: 'assets/welcome-bags/large-1.webp', alt: 'Large welcome bag with your logo and everything that comes inside' },
        { src: 'assets/welcome-bags/large-2.webp', alt: 'Savory crackers', gallery: false },
        { src: 'assets/welcome-bags/large-3.webp', alt: 'Peppermint taffy', gallery: false },
        { src: 'assets/welcome-bags/large-4.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/welcome-bags/large-5.webp', alt: 'Deanan Gourmet popcorn', gallery: false },
        { src: 'assets/welcome-bags/large-6.webp', alt: 'Three 16 oz waters', gallery: false },
        { src: 'assets/welcome-bags/large-7.webp', alt: 'Six neoprene koozies with your logo', gallery: false }
      ],
      items: [['Savory crackers', '9 oz'], ['Peppermint', '6 oz'], ['Coffee', '5.25 oz'], ['Popcorn', '4.1 oz'], ['Water', '3 × 16 oz'], ['Neoprene koozies with your custom logo', '6'], ['Card with your business info', '✓']]
    },
    { id: 'vr-sampler', category: 'vacation', capri: true, wrap: false, name: 'Gulf Coast Sampler', price: 70,
      size: '16 × 6 × 12 · Navy & White Laminate',
      photos: [
        { src: 'assets/samplers/sampler-1.webp', alt: 'Gulf Coast Sampler welcome bag with its contents' },
        { src: 'assets/samplers/sampler-2.webp', alt: 'Savory crackers', gallery: false },
        { src: 'assets/samplers/sampler-4.webp', alt: 'Peppermint taffy in a jar', gallery: false },
        { src: 'assets/samplers/sampler-5.webp', alt: 'Stevie Lew\'s blueberry preserves', gallery: false },
        { src: 'assets/samplers/sampler-6.webp', alt: 'Neoprene koozies with your logo', gallery: false },
        { src: 'assets/samplers/sampler-7.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/samplers/sampler-8.webp', alt: 'Rockport Coffee', gallery: false },
        { src: 'assets/samplers/sampler-9.webp', alt: 'Water', gallery: false },
        { src: 'assets/samplers/sampler-10.webp', alt: 'Deanan Gourmet popcorn', gallery: false }
      ],
      items: [['Savory crackers', '6 oz'], ['Peppermint', '4 oz'], ['Blueberry preserves', '16 oz'], ['Neoprene koozies with your company logo', '4'], ['Cinnamon pecans', '6 oz'], ['Coffee', '8 oz'], ['Water', '2 × 16 oz'], ['Popcorn', '2.6 oz'], ['Card with your business info', '✓']]
    },

    /* ---- Realtor Closing Gifts #1-#14 ----
       Contents and pricing from the customer's Dec 11 2026 update. */
    { id: 'rc-01', category: 'realtor', num: 1, name: 'Realtor Basket #1', price: 67,
      photos: [
        { src: 'assets/baskets/basket-01-1.webp', alt: 'Realtor Basket #1' },
        { src: 'assets/baskets/basket-01-2.webp', alt: 'Realtor Basket #1, another view' },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-honey.webp', alt: 'Honey', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-mini-jelly.webp', alt: 'Jelly', gallery: false },
        { src: 'assets/baskets/item-olive-oil.webp', alt: 'Olive oil', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false }
      ],
      items: [['Small bushel basket', 'Basket'], ['Popcorn', '2.6 oz'], ['Honey', '1 lb'], ['Peony goat milk soap', '3 oz'], ['Jelly', '2 oz'], ['Olive oil', '2 oz'], ['Pecan pralines', '2']],
      material: 'bushel' },
    { id: 'rc-02', category: 'realtor', num: 2, name: 'Realtor Basket #2', price: 91.75,
      photos: [
        { src: 'assets/baskets/basket-02-2.webp', alt: 'Realtor Basket #2' },
        { src: 'assets/baskets/basket-02-1.webp', alt: 'Realtor Basket #2, another view' },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-mini-jelly.webp', alt: 'Jelly', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-olive-oil.webp', alt: 'Olive oil', gallery: false },
        { src: 'assets/baskets/item-honey.webp', alt: 'Honey', gallery: false },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false }
      ],
      items: [['Small bushel basket', 'Basket'], ['Cinnamon pecans', '6 oz'], ['Pecan pralines', '2'], ['Jelly', '2 oz'], ['Peony goat milk soap', '3 oz'], ['Olive oil', '2 oz'], ['Honey', '1 lb'], ['Coastal coffee mug', '1']],
      material: 'bushel' },
    { id: 'rc-03', category: 'realtor', num: 3, name: 'Realtor Basket #3', price: 139.18,
      photos: [
        { src: 'assets/baskets/basket-03-2.webp', alt: 'Realtor Basket #3' },
        { src: 'assets/baskets/basket-03-1.webp', alt: 'Realtor Basket #3, another view' },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-honey.webp', alt: 'Honey', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-coffee.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-tea-towel.webp', alt: 'Coastal tea towel', gallery: false }
      ],
      items: [['Bushel basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Honey', '1 lb'], ['Peony goat milk soap', '3 oz'], ['Cinnamon pecans', '6 oz'], ['Pecan pralines', '2'], ['Saltwater taffy', '3 oz'], ['Coffee', '8 oz'], ['Popcorn', '3.5 oz'], ['Coastal tea towel', '1']],
      material: 'bushel' },
    { id: 'rc-04', category: 'realtor', num: 4, name: 'Realtor Basket #4', price: 144.33,
      photos: [
        { src: 'assets/baskets/basket-04-1.webp', alt: 'Realtor Basket #4' },
        { src: 'assets/baskets/basket-04-2.webp', alt: 'Realtor Basket #4, another view' },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-honey.webp', alt: 'Honey', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-coffee.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-mini-jelly.webp', alt: 'Jelly', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-olive-oil.webp', alt: 'Olive oil', gallery: false }
      ],
      items: [['Bushel basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Honey', '1 lb'], ['Cinnamon pecans', '6 oz'], ['Coffee', '8 oz'], ['Popcorn', '5.3 oz'], ['Peony goat milk soap', '3 oz'], ['Jelly', '2 oz'], ['Pecan pralines', '2'], ['Saltwater taffy', '3 oz'], ['Olive oil', '2 oz']],
      material: 'bushel' },
    { id: 'rc-05', category: 'realtor', num: 5, name: 'Realtor Basket #5', price: 149.48,
      photos: [
        { src: 'assets/baskets/basket-05-2.webp', alt: 'Realtor Basket #5' },
        { src: 'assets/baskets/basket-05-1.webp', alt: 'Realtor Basket #5, another view' },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-champagne-glasses.webp', alt: 'Champagne glasses', gallery: false },
        { src: 'assets/baskets/item-olive-oil.webp', alt: 'Olive oil', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-tea-towel.webp', alt: 'Coastal tea towel', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-honey.webp', alt: 'Honey', gallery: false }
      ],
      items: [['Bushel basket', 'Basket'], ['Coastal coffee mug', '1'], ['Champagne glasses', '2'], ['Olive oil', '2 oz'], ['Popcorn', '3.5 oz'], ['Cinnamon pecans', '6 oz'], ['Pecan pralines', '2'], ['Coastal tea towels', '2'], ['Saltwater taffy', '3 oz'], ['Peony goat milk soap', '1'], ['Candle', '14.5 oz'], ['Honey', '1 lb']],
      material: 'bushel' },
    { id: 'rc-06', category: 'realtor', num: 6, name: 'Realtor Basket #6', price: 154.64,
      photos: [
        { src: 'assets/baskets/basket-06-1.webp', alt: 'Realtor Basket #6' },
        { src: 'assets/baskets/basket-06-2.webp', alt: 'Realtor Basket #6, another view' },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-coffee.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-tea-towel.webp', alt: 'Coastal tea towel', gallery: false },
        { src: 'assets/baskets/item-mini-jelly.webp', alt: 'Jelly', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-champagne-glasses.webp', alt: 'Champagne glasses', gallery: false }
      ],
      items: [['Cotton rope basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Cinnamon pecans', '6 oz'], ['Peony goat milk soap', '3 oz'], ['Coffee', '8 oz'], ['Popcorn', '5 oz'], ['Coastal tea towel', '1'], ['Saltwater taffy', '3 oz'], ['Jelly', '1'], ['Pecan praline', '1'], ['Champagne glasses', '2']],
      material: 'cotton' },
    { id: 'rc-07', category: 'realtor', num: 7, name: 'Realtor Basket #7', price: 159.79,
      photos: [
        { src: 'assets/baskets/basket-07-2.webp', alt: 'Realtor Basket #7' },
        { src: 'assets/baskets/basket-07-1.webp', alt: 'Realtor Basket #7, another view' },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-champagne-glasses.webp', alt: 'Champagne glasses', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-olive-oil.webp', alt: 'Olive oil', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-mini-jelly.webp', alt: 'Jelly', gallery: false },
        { src: 'assets/baskets/item-turquoise-towel.webp', alt: 'Turkish towel “Salt Air and Sunshine”', gallery: false },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Popcorn', '3.5 oz'], ['Champagne glasses', '2'], ['Saltwater taffy', '6 oz'], ['Pecans', '6 oz'], ['Peony goat milk soap', '3 oz'], ['Olive oil', '2 oz'], ['Pecan praline', '1'], ['Jelly', '2 oz'], ['Turkish towel “Salt Air and Sunshine”', '40 × 70 in'], ['Coastal coffee mugs', '2']],
      material: 'hyacinth' },
    { id: 'rc-08', category: 'realtor', num: 8, name: 'Realtor Basket #8', price: 164.95,
      photos: [
        { src: 'assets/baskets/basket-08-2.webp', alt: 'Realtor Basket #8' },
        { src: 'assets/baskets/basket-08-1.webp', alt: 'Realtor Basket #8, another view' },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-coffee.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/baskets/item-royal-blue-towel.webp', alt: 'Turkish towel “Rockport”', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-jam.webp', alt: 'Jam', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Candle', '14.5 oz'], ['Saltwater taffy', '3 oz'], ['Coastal coffee mug', '1'], ['Cinnamon pecans', '6 oz'], ['Coffee', '8 oz'], ['Turkish towel “Rockport”', '40 × 70 in'], ['Peony goat milk soap', '3 oz'], ['Popcorn', '5 oz'], ['Pecan pralines', '2'], ['Jam', '16 oz']],
      material: 'hyacinth' },
    { id: 'rc-09', category: 'realtor', num: 9, name: 'Realtor Basket #9', price: 164.95,
      photos: [
        { src: 'assets/baskets/basket-09-1.webp', alt: 'Realtor Basket #9' },
        { src: 'assets/baskets/basket-09-2.webp', alt: 'Realtor Basket #9, another view' },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-mini-jelly.webp', alt: 'Jelly', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-teal-towel.webp', alt: 'Turkish towel “Rockport”', gallery: false },
        { src: 'assets/baskets/item-champagne-glasses.webp', alt: 'Champagne glasses', gallery: false },
        { src: 'assets/baskets/item-coasters.webp', alt: 'Resin coasters', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Popcorn', '5 oz'], ['Cinnamon pecans', '6 oz'], ['Peony goat milk soap', '3 oz'], ['Saltwater taffy', '3 oz'], ['Jelly', '2 oz'], ['Pecan pralines', '2'], ['Turkish towel “Rockport”', '40 × 70 in'], ['Champagne glasses', '2'], ['Resin coasters', '2']],
      material: 'hyacinth' },
    { id: 'rc-10', category: 'realtor', num: 10, name: 'Realtor Basket #10', price: 170.1,
      photos: [
        { src: 'assets/baskets/basket-10-2.webp', alt: 'Realtor Basket #10' },
        { src: 'assets/baskets/basket-10-1.webp', alt: 'Realtor Basket #10, another view' },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-jam.webp', alt: 'Jam', gallery: false },
        { src: 'assets/baskets/item-honey.webp', alt: 'Honey', gallery: false },
        { src: 'assets/baskets/item-champagne-glasses.webp', alt: 'Champagne glasses', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-coffee.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-charcuterie-board.webp', alt: 'Resin charcuterie board', gallery: false }
      ],
      items: [['Bushel basket', 'Basket'], ['Coastal coffee mug', '1'], ['Peony goat milk soap', '3 oz'], ['Jam', '16 oz'], ['Honey', '1 lb'], ['Champagne glasses', '2'], ['Cinnamon pecans', '6 oz'], ['Coffee', '8 oz'], ['Saltwater taffy', '3 oz'], ['Popcorn', '1.5 oz'], ['Resin charcuterie board', '16 × 10 in']],
      material: 'bushel' },
    { id: 'rc-11', category: 'realtor', num: 11, name: 'Realtor Basket #11', price: 180.41,
      photos: [
        { src: 'assets/baskets/basket-11-2.webp', alt: 'Realtor Basket #11' },
        { src: 'assets/baskets/basket-11-1.webp', alt: 'Realtor Basket #11, another view' },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-jam.webp', alt: 'Jam', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-coffee.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-charcuterie-board.webp', alt: 'Resin charcuterie board', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false }
      ],
      items: [['Cotton rope basket', 'Basket'], ['Coastal coffee mug', '1'], ['Candle', '14.5 oz'], ['Jam', '16 oz'], ['Cinnamon pecans', '6 oz'], ['Popcorn', '5.3 oz'], ['Coffee', '8 oz'], ['Pecan pralines', '2'], ['Saltwater taffy', '3 oz'], ['Resin charcuterie board', '16 × 10 in'], ['Peony goat milk soap', '3 oz']],
      material: 'cotton' },
    { id: 'rc-12', category: 'realtor', num: 12, name: 'Realtor Basket #12', price: 180.41, champagne: true,
      photos: [
        { src: 'assets/baskets/basket-12-2.webp', alt: 'Realtor Basket #12' },
        { src: 'assets/baskets/basket-12-1.webp', alt: 'Realtor Basket #12, another view' },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-coffee.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-champagne-glasses.webp', alt: 'Champagne glasses', gallery: false },
        { src: 'assets/baskets/item-charcuterie-board.webp', alt: 'Resin charcuterie board', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Cinnamon pecans', '6 oz'], ['Popcorn', '5.3 oz'], ['Coffee', '8 oz'], ['Saltwater taffy', '3 oz'], ['Pecan pralines', '2'], ['Peony goat milk soap', '3 oz'], ['Champagne glasses', '2'], ['Resin charcuterie board', '16 × 10 in']],
      material: 'hyacinth' },
    { id: 'rc-13', category: 'realtor', num: 13, name: 'Realtor Basket #13', price: 180.41,
      photos: [
        { src: 'assets/baskets/basket-13-1.webp', alt: 'Realtor Basket #13' },
        { src: 'assets/baskets/basket-13-2.webp', alt: 'Realtor Basket #13, another view' },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-honey.webp', alt: 'Honey', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-white-peony-soap.webp', alt: 'Peony goat milk soap', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-mini-jelly.webp', alt: 'Jelly', gallery: false },
        { src: 'assets/baskets/item-coffee.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/baskets/item-charcuterie-board.webp', alt: 'Resin charcuterie board', gallery: false }
      ],
      items: [['Cotton rope basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Cinnamon pecans', '6 oz'], ['Honey', '1 lb'], ['Popcorn', '5.3 oz'], ['Peony goat milk soap', '3 oz'], ['Pecan pralines', '2'], ['Jelly', '2 oz'], ['Saltwater taffy', '3 oz'], ['Coffee', '8 oz'], ['Resin charcuterie board', '16 × 10 in']],
      material: 'cotton' },
    { id: 'rc-14', category: 'realtor', num: 14, name: 'Realtor Basket #14', price: 206.19,
      photos: [
        { src: 'assets/baskets/basket-14-2.webp', alt: 'Realtor Basket #14' },
        { src: 'assets/baskets/basket-14-1.webp', alt: 'Realtor Basket #14, another view' },
        { src: 'assets/baskets/item-coffee-mug.webp', alt: 'Coastal coffee mug', gallery: false },
        { src: 'assets/baskets/item-jam.webp', alt: 'Jam', gallery: false },
        { src: 'assets/baskets/item-candle.webp', alt: 'Candle', gallery: false },
        { src: 'assets/baskets/item-cinnamon-pecans.webp', alt: 'Cinnamon pecans', gallery: false },
        { src: 'assets/baskets/item-popcorn.webp', alt: 'Popcorn', gallery: false },
        { src: 'assets/baskets/item-turtle-ornament.webp', alt: 'Resin turtle ornament', gallery: false },
        { src: 'assets/baskets/item-browl-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-blue-praline.webp', alt: 'Pecan praline', gallery: false },
        { src: 'assets/baskets/item-coffee.webp', alt: 'Coffee', gallery: false },
        { src: 'assets/baskets/item-turquoise-towel-rockport.webp', alt: 'Turkish towel “Rockport”', gallery: false },
        { src: 'assets/baskets/item-charcuterie-board.webp', alt: 'Resin charcuterie board', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Coastal coffee mug', '1'], ['Jam', '16 oz'], ['Candle', '14.5 oz'], ['Cinnamon pecans', '6 oz'], ['Popcorn', '5.3 oz'], ['Resin turtle ornament', '1'], ['Pecan pralines', '2'], ['Saltwater taffy', '3 oz'], ['Coffee', '8 oz'], ['Turkish towel “Rockport”', '40 × 70 in'], ['Resin charcuterie board', '16 × 10 in']],
      material: 'hyacinth' },
  ]
};
