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
        { src: 'assets/baskets/basket-01-3.webp', alt: 'Pink rose bar soap', gallery: false },
        { src: 'assets/baskets/basket-01-4.webp', alt: 'Praline pecans in brown bag', gallery: false },
        { src: 'assets/baskets/basket-01-5.webp', alt: 'Cinnamon pecans in red bag', gallery: false },
        { src: 'assets/baskets/basket-01-6.webp', alt: 'Garlic olive oil bottle', gallery: false },
        { src: 'assets/baskets/basket-01-7.webp', alt: 'Blue and pink champagne flute set', gallery: false },
        { src: 'assets/baskets/basket-01-8.webp', alt: 'Deanan Kettle Popcorn', gallery: false },
        { src: 'assets/baskets/basket-01-9.webp', alt: 'Deanan Buttery Popcorn', gallery: false }
      ],
      items: [['Small bushel basket', 'Basket'], ['Popcorn', '2.6 oz'], ['Honey', '1 lb'], ['Peony goat milk soap', '3 oz'], ['Jelly', '2 oz'], ['Olive oil', '2 oz'], ['Pecan pralines', '2']],
      material: 'bushel' },
    { id: 'rc-02', category: 'realtor', num: 2, name: 'Realtor Basket #2', price: 91.75,
      photos: [
        { src: 'assets/baskets/basket-02-1.webp', alt: 'Realtor Basket #2' },
        { src: 'assets/baskets/basket-02-2.webp', alt: 'Realtor Basket #2, another view' },
        { src: 'assets/baskets/basket-02-3.webp', alt: 'Red rose bar soap', gallery: false },
        { src: 'assets/baskets/basket-02-4.webp', alt: 'Praline pecans in brown bag', gallery: false },
        { src: 'assets/baskets/basket-02-5.webp', alt: 'Cinnamon pecans in red bag', gallery: false },
        { src: 'assets/baskets/basket-02-6.webp', alt: 'Garlic olive oil bottle', gallery: false },
        { src: 'assets/baskets/basket-02-7.webp', alt: 'Blue and pink champagne flute set', gallery: false },
        { src: 'assets/baskets/basket-02-8.webp', alt: 'Deanan Kettle Popcorn', gallery: false },
        { src: 'assets/baskets/basket-02-9.webp', alt: 'Deanan Buttery Popcorn', gallery: false },
        { src: 'assets/baskets/basket-02-10.webp', alt: 'Colonial Candle Driftwood scented candle', gallery: false }
      ],
      items: [['Small bushel basket', 'Basket'], ['Cinnamon pecans', '6 oz'], ['Pecan pralines', '2'], ['Jelly', '2 oz'], ['Peony goat milk soap', '3 oz'], ['Olive oil', '2 oz'], ['Honey', '1 lb'], ['Coastal coffee mug', '1']],
      material: 'bushel' },
    { id: 'rc-03', category: 'realtor', num: 3, name: 'Realtor Basket #3', price: 139.18,
      photos: [
        { src: 'assets/baskets/basket-03-1.webp', alt: 'Realtor Basket #3' },
        { src: 'assets/baskets/basket-03-2.webp', alt: 'Realtor Basket #3, another view' },
        { src: 'assets/baskets/basket-03-3.webp', alt: 'Light blue bar soap', gallery: false },
        { src: 'assets/baskets/basket-03-4.webp', alt: 'Praline pecans in brown bag', gallery: false },
        { src: 'assets/baskets/basket-03-5.webp', alt: 'Cinnamon pecans in blue bag', gallery: false },
        { src: 'assets/baskets/basket-03-6.webp', alt: 'Garlic olive oil bottle', gallery: false },
        { src: 'assets/baskets/basket-03-7.webp', alt: 'Blue and pink champagne flute set', gallery: false },
        { src: 'assets/baskets/basket-03-8.webp', alt: 'Deanan Kettle Popcorn', gallery: false },
        { src: 'assets/baskets/basket-03-9.webp', alt: 'Deanan Buttery Popcorn', gallery: false },
        { src: 'assets/baskets/basket-03-10.webp', alt: 'Colonial Candle Driftwood scented candle', gallery: false },
        { src: 'assets/baskets/basket-03-11.webp', alt: 'Blue and sand sea turtle coffee mug', gallery: false },
        { src: 'assets/baskets/basket-03-12.webp', alt: 'Hebert Honey jar', gallery: false },
        { src: 'assets/baskets/basket-03-13.webp', alt: 'Blue and white seashell tea towel', gallery: false }
      ],
      items: [['Bushel basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Honey', '1 lb'], ['Peony goat milk soap', '3 oz'], ['Cinnamon pecans', '6 oz'], ['Pecan pralines', '2'], ['Saltwater taffy', '3 oz'], ['Coffee', '8 oz'], ['Popcorn', '3.5 oz'], ['Coastal tea towel', '1']],
      material: 'bushel' },
    { id: 'rc-04', category: 'realtor', num: 4, name: 'Realtor Basket #4', price: 144.33,
      photos: [
        { src: 'assets/baskets/basket-04-1.webp', alt: 'Realtor Basket #4' },
        { src: 'assets/baskets/basket-04-2.webp', alt: 'Realtor Basket #4, another view' },
        { src: 'assets/baskets/basket-04-3.webp', alt: 'Yellow bar soap', gallery: false },
        { src: 'assets/baskets/basket-04-4.webp', alt: 'Praline pecans in brown bag', gallery: false },
        { src: 'assets/baskets/basket-04-5.webp', alt: 'Cinnamon pecans in red bag', gallery: false },
        { src: 'assets/baskets/basket-04-6.webp', alt: 'Garlic olive oil bottle', gallery: false },
        { src: 'assets/baskets/basket-04-7.webp', alt: 'Blue and pink champagne flute set', gallery: false },
        { src: 'assets/baskets/basket-04-8.webp', alt: 'Deanan Kettle Popcorn', gallery: false },
        { src: 'assets/baskets/basket-04-9.webp', alt: 'Deanan Buttery Popcorn', gallery: false },
        { src: 'assets/baskets/basket-04-10.webp', alt: 'Colonial Candle Driftwood scented candle', gallery: false },
        { src: 'assets/baskets/basket-04-11.webp', alt: 'Blue and sand sea turtle coffee mug', gallery: false },
        { src: 'assets/baskets/basket-04-12.webp', alt: 'Hebert Honey jar', gallery: false },
        { src: 'assets/baskets/basket-04-13.webp', alt: 'Blue and white seashell tea towel', gallery: false },
        { src: 'assets/baskets/basket-04-14.webp', alt: 'Yellow and white striped tea towel', gallery: false }
      ],
      items: [['Bushel basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Honey', '1 lb'], ['Cinnamon pecans', '6 oz'], ['Coffee', '8 oz'], ['Popcorn', '5.3 oz'], ['Peony goat milk soap', '3 oz'], ['Jelly', '2 oz'], ['Pecan pralines', '2'], ['Saltwater taffy', '3 oz'], ['Olive oil', '2 oz']],
      material: 'bushel' },
    { id: 'rc-05', category: 'realtor', num: 5, name: 'Realtor Basket #5', price: 149.48,
      photos: [
        { src: 'assets/baskets/basket-05-1.webp', alt: 'Realtor Basket #5' },
        { src: 'assets/baskets/basket-05-2.webp', alt: 'Realtor Basket #5, another view' },
        { src: 'assets/baskets/basket-05-3.webp', alt: 'Pink peony bar soap', gallery: false },
        { src: 'assets/baskets/basket-05-4.webp', alt: 'Praline pecans in brown bag', gallery: false },
        { src: 'assets/baskets/basket-05-5.webp', alt: 'Cinnamon pecans in blue bag', gallery: false },
        { src: 'assets/baskets/basket-05-6.webp', alt: 'Garlic olive oil bottle', gallery: false },
        { src: 'assets/baskets/basket-05-7.webp', alt: 'Blue and pink champagne flute set', gallery: false },
        { src: 'assets/baskets/basket-05-8.webp', alt: 'Deanan Kettle Popcorn', gallery: false },
        { src: 'assets/baskets/basket-05-9.webp', alt: 'Deanan Buttery Popcorn', gallery: false },
        { src: 'assets/baskets/basket-05-10.webp', alt: 'Cinnamon pecans in blue bag', gallery: false },
        { src: 'assets/baskets/basket-05-11.webp', alt: 'Colonial Candle Ocean Storm scented candle', gallery: false },
        { src: 'assets/baskets/basket-05-12.webp', alt: 'Blue and sand sea turtle coffee mug', gallery: false },
        { src: 'assets/baskets/basket-05-13.webp', alt: 'Hebert Honey jar', gallery: false },
        { src: 'assets/baskets/basket-05-14.webp', alt: 'Blue and white seashell tea towel', gallery: false }
      ],
      items: [['Bushel basket', 'Basket'], ['Coastal coffee mug', '1'], ['Champagne glasses', '2'], ['Olive oil', '2 oz'], ['Popcorn', '3.5 oz'], ['Cinnamon pecans', '6 oz'], ['Pecan pralines', '2'], ['Coastal tea towels', '2'], ['Saltwater taffy', '3 oz'], ['Peony goat milk soap', '1'], ['Candle', '14.5 oz'], ['Honey', '1 lb']],
      material: 'bushel' },
    { id: 'rc-06', category: 'realtor', num: 6, name: 'Realtor Basket #6', price: 154.64,
      photos: [
        { src: 'assets/baskets/basket-06-1.webp', alt: 'Realtor Basket #6' },
        { src: 'assets/baskets/basket-06-2.webp', alt: 'Realtor Basket #6, another view' },
        { src: 'assets/baskets/basket-06-3.webp', alt: 'Brown praline candy', gallery: false },
        { src: 'assets/baskets/basket-06-4.webp', alt: 'Coasters', gallery: false },
        { src: 'assets/baskets/basket-06-5.webp', alt: 'Flower candle', gallery: false },
        { src: 'assets/baskets/basket-06-6.webp', alt: 'Blue praline candy', gallery: false },
        { src: 'assets/baskets/basket-06-7.webp', alt: 'Rockport coffee bag', gallery: false },
        { src: 'assets/baskets/basket-06-8.webp', alt: 'Rockport TX towel', gallery: false },
        { src: 'assets/baskets/basket-06-9.webp', alt: 'Vanilla popcorn', gallery: false },
        { src: 'assets/baskets/basket-06-10.webp', alt: 'Colonial Candle Ambrosia Tea', gallery: false },
        { src: 'assets/baskets/basket-06-11.webp', alt: 'Turtle mug pink and sand', gallery: false },
        { src: 'assets/baskets/basket-06-12.webp', alt: 'Potter Country Store pecans blue bag', gallery: false },
        { src: 'assets/baskets/basket-06-13.webp', alt: 'Resin ocean cutting board', gallery: false },
        { src: 'assets/baskets/basket-06-14.webp', alt: 'Champagne flutes blue and pink', gallery: false }
      ],
      items: [['Cotton rope basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Cinnamon pecans', '6 oz'], ['Peony goat milk soap', '3 oz'], ['Coffee', '8 oz'], ['Popcorn', '5 oz'], ['Coastal tea towel', '1'], ['Saltwater taffy', '3 oz'], ['Jelly', '1'], ['Pecan praline', '1'], ['Champagne glasses', '2']],
      material: 'cotton' },
    { id: 'rc-07', category: 'realtor', num: 7, name: 'Realtor Basket #7', price: 159.79,
      photos: [
        { src: 'assets/baskets/basket-07-1.webp', alt: 'Realtor Basket #7' },
        { src: 'assets/baskets/basket-07-2.webp', alt: 'Realtor Basket #7, another view' },
        { src: 'assets/baskets/basket-07-3.webp', alt: 'Vanilla popcorn', gallery: false },
        { src: 'assets/baskets/basket-07-4.webp', alt: 'Potter Country Store pecans blue bag', gallery: false },
        { src: 'assets/baskets/basket-07-5.webp', alt: 'Flower candle', gallery: false },
        { src: 'assets/baskets/basket-07-6.webp', alt: 'Coasters', gallery: false },
        { src: 'assets/baskets/basket-07-7.webp', alt: 'Brown praline candy', gallery: false },
        { src: 'assets/baskets/basket-07-8.webp', alt: 'Hebert Honey jar', gallery: false },
        { src: 'assets/baskets/basket-07-9.webp', alt: 'Rockport coffee bag', gallery: false },
        { src: 'assets/baskets/basket-07-10.webp', alt: 'Cherry preserves jar', gallery: false },
        { src: 'assets/baskets/basket-07-11.webp', alt: 'Turtle mug blue and sand', gallery: false },
        { src: 'assets/baskets/basket-07-12.webp', alt: 'Resin ocean cutting board', gallery: false },
        { src: 'assets/baskets/basket-07-13.webp', alt: 'Turkish towel Salt Air and Sunshine', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Popcorn', '3.5 oz'], ['Champagne glasses', '2'], ['Saltwater taffy', '6 oz'], ['Pecans', '6 oz'], ['Peony goat milk soap', '3 oz'], ['Olive oil', '2 oz'], ['Pecan praline', '1'], ['Jelly', '2 oz'], ['Turkish towel "Salt Air and Sunshine"', '40 × 70 in'], ['Coastal coffee mugs', '2']],
      material: 'hyacinth' },
    { id: 'rc-08', category: 'realtor', num: 8, name: 'Realtor Basket #8', price: 164.95,
      photos: [
        { src: 'assets/baskets/basket-08-1.webp', alt: 'Realtor Basket #8' },
        { src: 'assets/baskets/basket-08-2.webp', alt: 'Realtor Basket #8, another view' },
        { src: 'assets/baskets/basket-08-3.webp', alt: 'Blue praline candy', gallery: false },
        { src: 'assets/baskets/basket-08-4.webp', alt: 'Hebert Honey jar', gallery: false },
        { src: 'assets/baskets/basket-08-5.webp', alt: 'Vanilla popcorn', gallery: false },
        { src: 'assets/baskets/basket-08-6.webp', alt: 'Brown praline candy', gallery: false },
        { src: 'assets/baskets/basket-08-7.webp', alt: 'Flower candle', gallery: false },
        { src: 'assets/baskets/basket-08-8.webp', alt: 'Blue praline candy', gallery: false },
        { src: 'assets/baskets/basket-08-9.webp', alt: 'Rockport TX towel', gallery: false },
        { src: 'assets/baskets/basket-08-10.webp', alt: 'Colonial Candle Ambrosia Tea', gallery: false },
        { src: 'assets/baskets/basket-08-11.webp', alt: 'Turtle mug pink and sand', gallery: false },
        { src: 'assets/baskets/basket-08-12.webp', alt: 'Potter Country Store pecans white bag', gallery: false },
        { src: 'assets/baskets/basket-08-13.webp', alt: 'Potter Country Store pecans blue bag', gallery: false },
        { src: 'assets/baskets/basket-08-14.webp', alt: 'Resin ocean cutting board', gallery: false },
        { src: 'assets/baskets/basket-08-15.webp', alt: 'Turkish towel Rockport royal blue', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Candle', '14.5 oz'], ['Saltwater taffy', '3 oz'], ['Coastal coffee mug', '1'], ['Cinnamon pecans', '6 oz'], ['Coffee', '8 oz'], ['Turkish towel "Rockport"', '40 × 70 in'], ['Peony goat milk soap', '3 oz'], ['Popcorn', '5 oz'], ['Pecan pralines', '2'], ['Jam', '16 oz']],
      material: 'hyacinth' },
    { id: 'rc-09', category: 'realtor', num: 9, name: 'Realtor Basket #9', price: 164.95,
      photos: [
        { src: 'assets/baskets/basket-09-1.webp', alt: 'Realtor Basket #9' },
        { src: 'assets/baskets/basket-09-2.webp', alt: 'Realtor Basket #9, another view' },
        { src: 'assets/baskets/basket-09-3.webp', alt: 'Coasters', gallery: false },
        { src: 'assets/baskets/basket-09-4.webp', alt: 'Blue praline candy', gallery: false },
        { src: 'assets/baskets/basket-09-5.webp', alt: 'Blue praline candy', gallery: false },
        { src: 'assets/baskets/basket-09-6.webp', alt: 'Coasters', gallery: false },
        { src: 'assets/baskets/basket-09-7.webp', alt: 'Flower candle', gallery: false },
        { src: 'assets/baskets/basket-09-8.webp', alt: 'Brown praline candy', gallery: false },
        { src: 'assets/baskets/basket-09-9.webp', alt: 'Vanilla popcorn', gallery: false },
        { src: 'assets/baskets/basket-09-10.webp', alt: 'Potter Country Store pecans blue bag', gallery: false },
        { src: 'assets/baskets/basket-09-11.webp', alt: 'Champagne flutes blue and pink', gallery: false },
        { src: 'assets/baskets/basket-09-12.webp', alt: 'Colonial Candle Ambrosia Tea', gallery: false },
        { src: 'assets/baskets/basket-09-13.webp', alt: 'Rockport TX towel', gallery: false },
        { src: 'assets/baskets/basket-09-14.webp', alt: 'Turtle mug pink and sand', gallery: false },
        { src: 'assets/baskets/basket-09-15.webp', alt: 'Welcome Home wicker basket', gallery: false },
        { src: 'assets/baskets/basket-09-16.webp', alt: 'Turkish towel teal', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Popcorn', '5 oz'], ['Cinnamon pecans', '6 oz'], ['Peony goat milk soap', '3 oz'], ['Saltwater taffy', '3 oz'], ['Jelly', '2 oz'], ['Pecan pralines', '2'], ['Turkish towel "Rockport"', '40 × 70 in'], ['Champagne glasses', '2'], ['Resin coasters', '2']],
      material: 'hyacinth' },
    { id: 'rc-10', category: 'realtor', num: 10, name: 'Realtor Basket #10', price: 170.1,
      photos: [
        { src: 'assets/baskets/basket-10-1.webp', alt: 'Realtor Basket #10' },
        { src: 'assets/baskets/basket-10-2.webp', alt: 'Realtor Basket #10, another view' },
        { src: 'assets/baskets/basket-10-3.webp', alt: 'Hebert Honey jar', gallery: false },
        { src: 'assets/baskets/basket-10-4.webp', alt: 'Champagne flutes blue and pink', gallery: false },
        { src: 'assets/baskets/basket-10-5.webp', alt: 'Resin ocean cutting board', gallery: false },
        { src: 'assets/baskets/basket-10-6.webp', alt: 'Potter Country Store pecans white bag', gallery: false },
        { src: 'assets/baskets/basket-10-7.webp', alt: 'Turtle mug blue and sand', gallery: false },
        { src: 'assets/baskets/basket-10-8.webp', alt: 'Flower candle', gallery: false },
        { src: 'assets/baskets/basket-10-9.webp', alt: 'Rockport coffee bag', gallery: false },
        { src: 'assets/baskets/basket-10-10.webp', alt: 'Vanilla popcorn', gallery: false },
        { src: 'assets/baskets/basket-10-11.webp', alt: 'Cherry preserves jar', gallery: false }
      ],
      items: [['Bushel basket', 'Basket'], ['Coastal coffee mug', '1'], ['Peony goat milk soap', '3 oz'], ['Jam', '16 oz'], ['Honey', '1 lb'], ['Champagne glasses', '2'], ['Cinnamon pecans', '6 oz'], ['Coffee', '8 oz'], ['Saltwater taffy', '3 oz'], ['Popcorn', '1.5 oz'], ['Resin charcuterie board', '16 × 10 in']],
      material: 'bushel' },
    { id: 'rc-11', category: 'realtor', num: 11, name: 'Realtor Basket #11', price: 180.41,
      photos: [
        { src: 'assets/baskets/basket-11-1.webp', alt: 'Realtor Basket #11' },
        { src: 'assets/baskets/basket-11-2.webp', alt: 'Realtor Basket #11, another view' },
        { src: 'assets/baskets/basket-11-3.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-4.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-5.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-6.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-7.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-8.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-9.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-10.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-11.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-12.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-13.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-14.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-11-15.webp', alt: 'Basket item close-up', gallery: false }
      ],
      items: [['Cotton rope basket', 'Basket'], ['Coastal coffee mug', '1'], ['Candle', '14.5 oz'], ['Jam', '16 oz'], ['Cinnamon pecans', '6 oz'], ['Popcorn', '5.3 oz'], ['Coffee', '8 oz'], ['Pecan pralines', '2'], ['Saltwater taffy', '3 oz'], ['Resin charcuterie board', '16 × 10 in'], ['Peony goat milk soap', '3 oz']],
      material: 'cotton' },
    { id: 'rc-12', category: 'realtor', num: 12, name: 'Realtor Basket #12', price: 180.41, champagne: true,
      photos: [
        { src: 'assets/baskets/basket-12-1.webp', alt: 'Realtor Basket #12' },
        { src: 'assets/baskets/basket-12-2.webp', alt: 'Realtor Basket #12, another view' },
        { src: 'assets/baskets/basket-12-3.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-4.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-5.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-6.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-7.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-8.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-9.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-10.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-11.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-12.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-12-13.webp', alt: 'Basket item close-up', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Cinnamon pecans', '6 oz'], ['Popcorn', '5.3 oz'], ['Coffee', '8 oz'], ['Saltwater taffy', '3 oz'], ['Pecan pralines', '2'], ['Peony goat milk soap', '3 oz'], ['Champagne glasses', '2'], ['Resin charcuterie board', '16 × 10 in']],
      material: 'hyacinth' },
    { id: 'rc-13', category: 'realtor', num: 13, name: 'Realtor Basket #13', price: 180.41,
      photos: [
        { src: 'assets/baskets/basket-13-1.webp', alt: 'Realtor Basket #13' },
        { src: 'assets/baskets/basket-13-2.webp', alt: 'Realtor Basket #13, another view' },
        { src: 'assets/baskets/basket-13-3.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-4.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-5.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-6.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-7.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-8.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-9.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-10.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-11.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-12.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-13.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-14.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-13-15.webp', alt: 'Basket item close-up', gallery: false }
      ],
      items: [['Cotton rope basket', 'Basket'], ['Candle', '14.5 oz'], ['Coastal coffee mug', '1'], ['Cinnamon pecans', '6 oz'], ['Honey', '1 lb'], ['Popcorn', '5.3 oz'], ['Peony goat milk soap', '3 oz'], ['Pecan pralines', '2'], ['Jelly', '2 oz'], ['Saltwater taffy', '3 oz'], ['Coffee', '8 oz'], ['Resin charcuterie board', '16 × 10 in']],
      material: 'cotton' },
    { id: 'rc-14', category: 'realtor', num: 14, name: 'Realtor Basket #14', price: 206.19,
      photos: [
        { src: 'assets/baskets/basket-14-1.webp', alt: 'Realtor Basket #14' },
        { src: 'assets/baskets/basket-14-2.webp', alt: 'Realtor Basket #14, another view' },
        { src: 'assets/baskets/basket-14-3.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-4.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-5.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-6.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-7.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-8.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-9.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-10.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-11.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-12.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-13.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-14.webp', alt: 'Basket item close-up', gallery: false },
        { src: 'assets/baskets/basket-14-15.webp', alt: 'Basket item close-up', gallery: false }
      ],
      items: [['Water hyacinth basket', 'Basket'], ['Coastal coffee mug', '1'], ['Jam', '16 oz'], ['Candle', '14.5 oz'], ['Cinnamon pecans', '6 oz'], ['Popcorn', '5.3 oz'], ['Resin turtle ornament', '1'], ['Pecan pralines', '2'], ['Saltwater taffy', '3 oz'], ['Coffee', '8 oz'], ['Turkish towel "Rockport"', '40 × 70 in'], ['Resin charcuterie board', '16 × 10 in']],
      material: 'hyacinth' }
  ]
};
