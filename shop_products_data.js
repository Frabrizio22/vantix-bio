// shop_products_data.js - Vantix Bio Product Catalog
// Version 5.0 - HOLY GRAIL - Auto-sync inventory from Google Sheets

// ============================================
// AUTO-INVENTORY SYSTEM
// ============================================

// Global inventory data (in-stock flags loaded from Supabase)
let INVENTORY_DATA = {};
let INVENTORY_LOADED = false;

// Load in-stock flags from Supabase (public_stock() returns only sku + in_stock).
// If the database call fails, each product keeps its default inStock value below.
const VX_SB_URL = 'https://mxhtxcpqgjmgwnurxguv.supabase.co';
const VX_SB_KEY = 'sb_publishable_S1BVqOpFWobGC2XiJV-E2w_BvJkkIkv';

async function loadInventory() {
  let data = null;
  try {
    const r = await fetch(VX_SB_URL + '/rest/v1/rpc/public_stock', {
      method: 'POST',
      headers: { apikey: VX_SB_KEY, Authorization: 'Bearer ' + VX_SB_KEY, 'Content-Type': 'application/json' },
      body: '{}'
    });
    if (r.ok) {
      const rows = await r.json();
      if (Array.isArray(rows) && rows.length) {
        data = {};
        rows.forEach(function (row) { data[row.sku] = { inStock: !!row.in_stock }; });
      }
    }
  } catch (e) {}
  if (data) {
    INVENTORY_DATA = data;
    INVENTORY_LOADED = true;
    if (typeof refreshProductGrid === 'function') refreshProductGrid();
  }
}

// Call immediately on page load
loadInventory();

// Helper: Get stock status for a SKU
function getStockStatus(sku) {
  if (!INVENTORY_LOADED || !INVENTORY_DATA[sku]) {
    return null; // Use default inStock value from product data
  }
  
  return {
    inStock: INVENTORY_DATA[sku].inStock,
    stock: INVENTORY_DATA[sku].stock || 0
  };
}

// ============================================
// PRODUCT DATA
// ============================================

const VX_PRODUCTS = {
    phase1: [
        // METABOLIC SIGNALING research peptides
        // Shop order: best sellers first, then current promotions, then the rest
        {
            sku: 'VX-RETA-20',
            name: 'VX-3 RT 20mg', 
            cartName: 'VX-3 RT 20mg',
            shortName: 'VX-3 RT',
            slug: 'vx-3r',
            category: 'metabolic-research',
            categoryLabel: 'LYOPHILIZED',
            size: '20mg',
            purity: '≥99%',
            price: 67,
            image: 'images/products/vx-3r-20mg.jpg',
            url: 'products/vx-3r.html',
            inStock: true,
            dualTested: true,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-TIRZ-30',
            name: 'VX-2 TZ 30mg', 
            cartName: 'VX-2 TZ 30mg',
            shortName: 'VX-2 TZ',
            slug: 'vx-2t',
            category: 'metabolic-research',
            categoryLabel: 'LYOPHILIZED',
            size: '30mg',
            purity: '≥99%',
            price: 59,
            image: 'images/products/vx-2t-30mg.jpg',
            url: 'products/vx-2t.html',
            inStock: true,  // Back in stock
            dualTested: true,
            // Dynamic stock getter
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-MOTS-10B',
            name: 'MOTS-c 10mg, Batch 002',
            cartName: 'MOTS-c 10mg Batch 002',
            shortName: 'MOTS-c Batch 002',
            slug: 'mots-c-batch-2',
            category: 'metabolic',
            categoryLabel: 'LIMITED BATCH',
            size: '10mg',
            purity: '98.939%',
            price: 25,
            packs: [
                { label: '1 vial', qty: 1, sku: 'VX-MOTS-10B', cartName: 'MOTS-c 10mg Batch 002', price: 25, was: 25 },
                { label: '4 vials', qty: 4, sku: 'VX-MOTS-10B', cartName: 'MOTS-c 10mg Batch 002', price: 79, was: 100 }
            ],
            image: 'images/products/mots-c-10mg-batch2.jpg',
            url: 'products/mots-c-batch-2.html',
            inStock: true,
            dualTested: true,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-GHK-50',
            name: 'GHK-Cu 50mg', 
            cartName: 'GHK-Cu 50mg',
            shortName: 'GHK-Cu',
            slug: 'ghk-cu',
            category: 'tissue-repair',
            categoryLabel: 'LYOPHILIZED',
            size: '50mg',
            purity: '≥99%',
            price: 25,
            packs: [
                { label: '1 vial', qty: 1, sku: 'VX-GHK-50', cartName: 'GHK-Cu 50mg', price: 25, was: 25 },
                { label: '2 vials', qty: 2, sku: 'VX-GHK-50', cartName: 'GHK-Cu 50mg', price: 44, was: 50 }
            ],
            image: 'images/products/ghk-cu-50mg.jpg',
            url: 'products/ghk-cu.html',
            inStock: true,
            dualTested: true,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-KPV-10',
            name: 'KPV 10mg', 
            cartName: 'KPV 10mg',
            shortName: 'KPV',
            slug: 'kpv',
            category: 'tissue-repair',
            categoryLabel: 'LYOPHILIZED',
            size: '10mg',
            purity: '≥99%',
            price: 35,
            image: 'images/products/kpv-10mg.jpg',
            url: 'products/kpv.html',
            inStock: true,
            dualTested: false,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-AMQ-50',
            name: '5-Amino 1MQ 50mg',
            cartName: '5-Amino 1MQ 50mg',
            shortName: '5-Amino 1MQ',
            slug: '5-amino-1mq',
            category: 'tissue-repair',
            categoryLabel: 'LYOPHILIZED',
            size: '50mg',
            purity: '≥99%',
            price: 40,
            image: 'images/products/5-amino-1mq-50mg.jpg',
            url: 'products/5-amino-1mq.html',
            inStock: true,
            dualTested: false,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-BPC-10',
            name: 'BPC-157 10mg', 
            cartName: 'BPC-157 10mg',
            shortName: 'BPC-157',
            slug: 'bpc-157',
            category: 'tissue-repair',
            categoryLabel: 'LYOPHILIZED',
            size: '10mg',
            purity: '≥99%',
            price: 30,
            image: 'images/products/bpc-157-10mg.jpg',
            url: 'products/bpc-157.html',
            inStock: true,
            dualTested: true,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-TB-10',
            name: 'TB-500 10mg', 
            cartName: 'TB-500 10mg',
            shortName: 'TB-500',
            slug: 'tb-500',
            category: 'tissue-repair',
            categoryLabel: 'LYOPHILIZED',
            size: '10mg',
            purity: '≥99%',
            price: 38,
            image: 'images/products/tb-500-10mg.jpg',
            url: 'products/tb-500.html',
            inStock: true,
            dualTested: true,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-TESA-10',
            name: 'Tesamorelin 10mg', 
            cartName: 'Tesa 10mg',
            shortName: 'Tesamorelin',
            slug: 'tesamorelin',
            category: 'gh-peptides',
            categoryLabel: 'LYOPHILIZED',
            size: '10mg',
            purity: '≥99%',
            price: 49,
            image: 'images/products/tesamorelin-10mg.jpg',
            url: 'products/tesamorelin.html',
            inStock: true,
            dualTested: false,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-NAD-1000',
            name: 'NAD+ 1000mg', 
            cartName: 'NAD+ 1000mg',
            shortName: 'NAD+',
            slug: 'nad-1000mg',
            category: 'metabolic',
            categoryLabel: 'LYOPHILIZED',
            size: '1000mg',
            purity: '≥99%',
            price: 59,
            bogoQty: 2,
            image: 'images/products/nad-1000mg.jpg',
            url: 'products/nad-1000mg.html',
            inStock: true,
            dualTested: false,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-CJC-5',
            name: 'CJC-1295 (No DAC) 5mg', 
            cartName: 'CJC-1295 5mg',
            shortName: 'CJC-1295',
            slug: 'cjc-1295',
            category: 'gh-peptides',
            categoryLabel: 'LYOPHILIZED',
            size: '5mg',
            purity: '≥99%',
            price: 29,
            image: 'images/products/cjc-1295-10mg.jpg',
            url: 'products/cjc-1295.html',
            inStock: false,
            dualTested: true,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-IPA-5',
            name: 'Ipamorelin 5mg', 
            cartName: 'Ipa 5mg',
            shortName: 'Ipamorelin',
            slug: 'ipamorelin',
            category: 'gh-peptides',
            categoryLabel: 'LYOPHILIZED',
            size: '5mg',
            purity: '≥99%',
            price: 28,
            image: 'images/products/ipamorelin-10mg.jpg',
            url: 'products/ipamorelin.html',
            inStock: false,
            dualTested: true,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },
        {
            sku: 'VX-MOTS-10',
            name: 'MOTS-c 10mg', 
            cartName: 'MOTS-C 10mg',
            shortName: 'MOTS-c',
            slug: 'mots-c',
            category: 'metabolic',
            categoryLabel: 'LYOPHILIZED',
            size: '10mg',
            purity: '≥99%',
            price: 32,
            image: 'images/products/mots-c-10mg.jpg',
            url: 'products/mots-c.html',
            inStock: false,
            dualTested: true,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        },

        // SUPPLIES
        {
            sku: 'VX-BAC-10',
            name: 'VX-H2O 10mL', 
            cartName: 'VX-H2O 10mL',
            shortName: 'VX-H2O',
            slug: 'vx-bw',
            category: 'supplies',
            categoryLabel: 'LAB SUPPLY',
            size: '10mL',
            purity: '',
            price: 12,
            image: 'images/products/vx-bw-10ml.jpg',
            url: '#',
            inStock: true,
            dualTested: false,
            get stock() {
                const status = getStockStatus(this.sku);
                return status ? status.stock : null;
            },
            get isInStock() {
                const status = getStockStatus(this.sku);
                return status !== null ? status.inStock : this.inStock;
            }
        }
    ],

    // Research Kits remain unchanged
    kits: [
        {
            id: 'tissue-repair',
            name: 'BPC-157 + TB-500 Bundle',
            shortName: 'BPC-157 + TB-500',
            description: 'Two-compound research pair',
            clinicalNote: 'BPC-157 10mg + TB-500 10mg research pair for in-vitro analysis',
            products: ['VX-BPC-10', 'VX-TB-10'],
            regularPrice: 68,
            stackPrice: 62,
            discount: 8.8,
            savings: 6,
            category: 'tissue-repair'
        },
        {
            id: 'gh-axis',
            name: 'CJC-1295 + Ipamorelin Bundle',
            shortName: 'CJC-1295 + Ipamorelin',
            description: 'GHRH and ghrelin receptor pathway research',
            clinicalNote: 'CJC-1295 + Ipamorelin research pair for GHRH and ghrelin receptor pathway analysis',
            products: ['VX-CJC-5', 'VX-IPA-5'],
            regularPrice: 57,
            stackPrice: 48,
            discount: 15.8,
            savings: 9,
            category: 'gh-peptides'
        },
        {
            id: 'mitochondrial-kit',
            name: 'NAD+ + MOTS-C Bundle',
            shortName: 'NAD+ + MOTS-C',
            description: 'Mitochondrial bioenergetics & NAD+ metabolism research',
            clinicalNote: 'NAD+ + MOTS-C combination for mitochondrial bioenergetics research',
            products: ['VX-NAD-1000', 'VX-MOTS-10B'],
            regularPrice: 84,
            stackPrice: 72,
            discount: 14.3,
            savings: 12,
            category: 'metabolic',
            inStock: true
        },
        {
            id: 'set-four',
            name: 'MOTS-c + KPV + GHK-Cu + 5-Amino 1MQ Bundle',
            shortName: 'MOTS-c + KPV + GHK-Cu + 5-Amino 1MQ',
            description: 'Four-vial research bundle',
            clinicalNote: 'MOTS-c 10mg + KPV 10mg + GHK-Cu 50mg + 5-Amino 1MQ 50mg, four separate vials',
            products: ['VX-MOTS-10B', 'VX-KPV-10', 'VX-GHK-50', 'VX-AMQ-50'],
            regularPrice: 125,
            stackPrice: 89,
            discount: 28.8,
            savings: 36,
            category: 'combo'
        },
        {
            id: 'mots-ghk',
            name: 'MOTS-c + GHK-Cu Bundle',
            shortName: 'MOTS-c + GHK-Cu',
            description: 'Two-vial research bundle',
            clinicalNote: 'MOTS-c 10mg + GHK-Cu 50mg, two separate vials',
            products: ['VX-MOTS-10B', 'VX-GHK-50'],
            regularPrice: 50,
            stackPrice: 39,
            discount: 22,
            savings: 11,
            category: 'combo'
        },
        {
            id: 'four-vial',
            name: 'BPC-157 + TB-500 + KPV + GHK-Cu Bundle',
            shortName: 'BPC-157 + TB-500 + KPV + GHK-Cu',
            description: 'Four-vial research bundle',
            clinicalNote: 'BPC-157 10mg + TB-500 10mg + KPV 10mg + GHK-Cu 50mg, four separate vials',
            products: ['VX-BPC-10', 'VX-TB-10', 'VX-KPV-10', 'VX-GHK-50'],
            regularPrice: 128,
            stackPrice: 79,
            discount: 38.3,
            savings: 49,
            category: 'combo'
        },
        {
            id: 'multi-system',
            name: 'Multi-System Research Kit',
            shortName: 'GHK-Cu + BPC-157 + NAD+',
            description: 'Three-compound research kit',
            clinicalNote: 'GHK-Cu + BPC-157 + NAD+ research kit for in-vitro analysis',
            products: ['VX-GHK-100', 'VX-BPC-10', 'VX-NAD-1000'],
            regularPrice: 131,
            stackPrice: 118,
            discount: 9.9,
            savings: 13,
            category: 'combo'
        }
    ]
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { VX_PRODUCTS, INVENTORY_DATA, loadInventory, getStockStatus };
}
