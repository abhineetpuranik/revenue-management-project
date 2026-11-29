/**
 * Client-side product name lookup.
 *
 * Maps each product ID (P001–P050) to a human-readable name chosen to match
 * the product's category and approximate price range in the synthetic dataset.
 *
 * These names are purely for display — they have no effect on any calculation.
 * If the pipeline is ever re-run with the same seed (RANDOM_SEED=42) and the
 * same product counts, the IDs are stable and this mapping remains accurate.
 */
export const PRODUCT_NAMES: Record<string, string> = {
  // Staples — P001–P012 (₹50–500)
  P001: 'Basmati Rice (5kg)',           // ₹398
  P002: 'Refined Sunflower Oil (1L)',   // ₹92
  P003: 'Whole Wheat Flour (10kg)',     // ₹217
  P004: 'Toor Dal (1kg)',               // ₹250
  P005: 'Mustard Oil (1L)',             // ₹422
  P006: 'Desi Ghee (500ml)',            // ₹487
  P007: 'Brown Sugar (1kg)',            // ₹260
  P008: 'Mixed Spices Pack',            // ₹385
  P009: 'Chana Dal (1kg)',              // ₹261
  P010: 'Loose Leaf Tea (250g)',        // ₹152
  P011: 'Groundnut Oil (1L)',           // ₹425
  P012: 'Urad Dal (1kg)',               // ₹357

  // Personal Care — P013–P022 (₹200–1500)
  P013: 'Anti-Dandruff Shampoo (400ml)', // ₹1223
  P014: 'Moisturising Body Lotion',      // ₹797
  P015: 'Eau de Parfum (100ml)',         // ₹1069
  P016: 'Night Repair Serum',            // ₹1025
  P017: 'Gentle Face Wash (200ml)',      // ₹240
  P018: 'Hair Growth Oil (200ml)',       // ₹1309
  P019: 'Sunscreen SPF 50 (100ml)',      // ₹582
  P020: 'Vitamin C Face Cream',          // ₹1064
  P021: 'Foaming Cleanser (150ml)',      // ₹230
  P022: 'Deep Conditioner (300ml)',      // ₹410

  // Electronics — P023–P030 (₹5,000–50,000)
  P023: 'Smart LED TV 32"',             // ₹25,077
  P024: 'Laptop (Core i5)',             // ₹48,285
  P025: 'Smart LED TV 40"',             // ₹25,510
  P026: 'Tablet 10"',                   // ₹39,133
  P027: 'Noise-Cancelling Headphones',  // ₹6,873
  P028: 'Premium Wireless Speaker',     // ₹12,677
  P029: 'Smart LED TV 43"',             // ₹26,704
  P030: 'Smartwatch',                   // ₹19,921

  // Clothing — P031–P040 (₹1,000–8,000)
  P031: "Men's Formal Blazer",          // ₹7,273
  P032: "Women's Kurti",                // ₹5,706
  P033: "Men's Slim-Fit Jeans",         // ₹6,381
  P034: "Women's Casual Dress",         // ₹3,596
  P035: "Men's Winter Jacket",          // ₹7,552
  P036: "Women's Formal Trousers",      // ₹7,947
  P037: "Men's Chinos",                 // ₹5,632
  P038: "Women's Cotton Salwar Set",    // ₹2,837
  P039: "Men's Formal Shirt",           // ₹6,818
  P040: "Women's Floral Skirt",         // ₹7,122

  // Impulse — P041–P050 (₹50–800)
  P041: 'Premium Dry Fruit Gift Box',   // ₹779
  P042: 'Fruit & Nut Mix (100g)',       // ₹222
  P043: 'Kettle-Cooked Chips (150g)',   // ₹430
  P044: 'Energy Drink (250ml)',         // ₹653
  P045: 'Chewing Gum (10 pieces)',      // ₹143
  P046: 'Mango Pickle (200g)',          // ₹416
  P047: 'Instant Noodles (Pack of 4)',  // ₹466
  P048: 'Roasted Almonds (100g)',       // ₹364
  P049: 'Luxury Hand Cream (75ml)',     // ₹639
  P050: 'Hand Sanitiser (200ml)',       // ₹448
};

/** Returns the display name for a product, falling back to the ID if unknown. */
export function getProductName(productId: string): string {
  return PRODUCT_NAMES[productId] ?? productId;
}
