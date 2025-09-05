import { ProductConfig } from '../../types/products';

// Import Indian traditional products
import sareesConfig from './sarees.json';
import salwarKameezConfig from './salwar-kameez.json';
import kurtiConfig from './kurti.json';
import lehengaConfig from './lehenga.json';
import kurtaPajamaConfig from './kurta-pajama.json';
import ethnicJewelryConfig from './ethnic-jewelry.json';
import indianFootwearConfig from './indian-footwear.json';
import indianSweetsConfig from './indian-sweets.json';
import spicesConfig from './spices.json';
import handicraftsConfig from './handicrafts.json';

// Import home textiles
import bedsheetsConfig from './bedsheets.json';
import curtainsConfig from './curtains.json';
import carpetsRugsConfig from './carpets-rugs.json';

// Import existing products
import jewelryConfig from './jewelry.json';
import handbagsConfig from './handbags.json';
import watchesConfig from './watches.json';
import sunglassesConfig from './sunglasses.json';
import perfumesConfig from './perfumes.json';
import makeupConfig from './makeup.json';
import skincareConfig from './skincare.json';
import furnitureConfig from './furniture.json';
import homeDecorConfig from './home-decor.json';
import kitchenwareConfig from './kitchenware.json';
import electronicsConfig from './electronics.json';
import booksConfig from './books.json';
import sportsEquipmentConfig from './sports-equipment.json';
import toysConfig from './toys.json';
import petProductsConfig from './pet-products.json';
import automotiveConfig from './automotive.json';
import foodProductsConfig from './food-products.json';
import beveragesConfig from './beverages.json';
import clothingConfig from './clothing.json';
import footwearConfig from './footwear.json';
import cropTopsConfig from './crop-tops.json';
import bellBottomsConfig from './bell-bottoms.json';
import dressesConfig from './dresses.json';
import jeansConfig from './jeans.json';
import skirtsConfig from './skirts.json';
import blousesConfig from './blouses.json';
import shortsConfig from './shorts.json';
import jumpsuitConfig from './jumpsuits.json';
import blazersConfig from './blazers.json';
import topsConfig from './tops.json';
import activewearConfig from './activewear.json';
import swimwearConfig from './swimwear.json';
import lingerieConfig from './lingerie.json';
import coatsJacketsConfig from './coats-jackets.json';
import eveningWearConfig from './evening-wear.json';
import accessoriesConfig from './accessories.json';
import artSuppliesConfig from './art-supplies.json';
import musicalInstrumentsConfig from './musical-instruments.json';
import gardenToolsConfig from './garden-tools.json';
import officeSuppliesConfig from './office-supplies.json';
import babyProductsConfig from './baby-products.json';
import healthWellnessConfig from './health-wellness.json';
import travelGearConfig from './travel-gear.json';

export const productConfigs: ProductConfig[] = [
  // Indian Traditional Wear
  sareesConfig as ProductConfig,
  salwarKameezConfig as ProductConfig,
  kurtiConfig as ProductConfig,
  lehengaConfig as ProductConfig,
  kurtaPajamaConfig as ProductConfig,
  
  // Indian Traditional Accessories
  ethnicJewelryConfig as ProductConfig,
  indianFootwearConfig as ProductConfig,
  
  // Indian Food & Culture
  indianSweetsConfig as ProductConfig,
  spicesConfig as ProductConfig,
  handicraftsConfig as ProductConfig,
  
  // Home Textiles
  bedsheetsConfig as ProductConfig,
  curtainsConfig as ProductConfig,
  carpetsRugsConfig as ProductConfig,
  
  // International Fashion & Accessories
  jewelryConfig as ProductConfig,
  handbagsConfig as ProductConfig,
  watchesConfig as ProductConfig,
  sunglassesConfig as ProductConfig,
  perfumesConfig as ProductConfig,
  makeupConfig as ProductConfig,
  skincareConfig as ProductConfig,
  clothingConfig as ProductConfig,
  footwearConfig as ProductConfig,
  
  // Western Female Fashion
  cropTopsConfig as ProductConfig,
  bellBottomsConfig as ProductConfig,
  dressesConfig as ProductConfig,
  jeansConfig as ProductConfig,
  skirtsConfig as ProductConfig,
  blousesConfig as ProductConfig,
  shortsConfig as ProductConfig,
  jumpsuitConfig as ProductConfig,
  blazersConfig as ProductConfig,
  topsConfig as ProductConfig,
  activewearConfig as ProductConfig,
  swimwearConfig as ProductConfig,
  lingerieConfig as ProductConfig,
  coatsJacketsConfig as ProductConfig,
  eveningWearConfig as ProductConfig,
  accessoriesConfig as ProductConfig,
  
  // Home & Living  
  furnitureConfig as ProductConfig,
  homeDecorConfig as ProductConfig,
  kitchenwareConfig as ProductConfig,
  
  // Technology & Media
  electronicsConfig as ProductConfig,
  booksConfig as ProductConfig,
  musicalInstrumentsConfig as ProductConfig,
  
  // Health & Lifestyle
  sportsEquipmentConfig as ProductConfig,
  healthWellnessConfig as ProductConfig,
  travelGearConfig as ProductConfig,
  
  // Family & Pets
  toysConfig as ProductConfig,
  babyProductsConfig as ProductConfig,
  petProductsConfig as ProductConfig,
  
  // Professional & Specialty
  automotiveConfig as ProductConfig,
  officeSuppliesConfig as ProductConfig,
  artSuppliesConfig as ProductConfig,
  gardenToolsConfig as ProductConfig,
  foodProductsConfig as ProductConfig,
  beveragesConfig as ProductConfig,
];

export const getProductConfig = (productId: string): ProductConfig | undefined => {
  return productConfigs.find(config => config.id === productId);
};

export const getProductsByCategory = () => {
  const categories: Record<string, ProductConfig[]> = {};
  
  productConfigs.forEach(product => {
    if (!categories[product.category]) {
      categories[product.category] = [];
    }
    categories[product.category].push(product);
  });
  
  return categories;
};