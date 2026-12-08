import catFootwear from "@/assets/cat-footwear.jpg";
import catSports from "@/assets/cat-sports.jpg";
import catApparel from "@/assets/cat-apparel.jpg";
import catHomeTextiles from "@/assets/cat-home-textiles.jpg";
import catBags from "@/assets/cat-bags.jpg";
import catCamping from "@/assets/cat-camping.jpg";
import catGrooming from "@/assets/cat-grooming.jpg";
import catHousehold from "@/assets/cat-household.jpg";
import catPlastic from "@/assets/cat-plastic.jpg";
import catFood from "@/assets/cat-food.jpg";

export type ProductGroup = { title?: string; items: string[] };

export type ProductCategory = {
  slug: string;
  name: string;
  description: string;
  image: string;
  eyebrow: string;
  headline: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  groups: ProductGroup[];
  customization?: { heading: string; copy: string };
  cta: string;
};

/** Product ranges taken from the ESS company profile. Do not add items that are not in the profile. */
export const productCategories: ProductCategory[] = [
  {
    slug: "footwear",
    name: "Footwear",
    description: "Sports, casual, formal, safety, outdoor and fashion footwear.",
    image: catFootwear,
    eyebrow: "Footwear Sourcing",
    headline: "Footwear for Retail, Work, Sport & Everyday Use",
    intro:
      "ESS helps international buyers explore footwear manufacturing options across sports, casual, formal, safety, outdoor and fashion categories.",
    metaTitle: "Footwear Sourcing from Pakistan | Easy Sourcing Solution",
    metaDescription:
      "Source sports, casual, formal, safety, outdoor and fashion footwear from Pakistan through ESS, with private-label coordination where available.",
    groups: [
      {
        title: "Men's & Unisex Footwear",
        items: ["Sports Shoes", "Casual Shoes", "Formal Shoes", "Driver Shoes", "Loafers", "Boots", "Chelsea Boots", "Safety Shoes", "Outdoor & Trekking Shoes", "Clogs", "Sliders", "Sandals", "Slippers"],
      },
      {
        title: "Women's Footwear",
        items: ["Casual Flats", "Heeled Shoes", "Sandals", "Slip-On Shoes", "Wedges", "Fashion Slides", "Mules", "Women's Sneakers", "House Slippers"],
      },
    ],
    customization: {
      heading: "Custom & Private-Label Footwear",
      copy: "Depending on product type and manufacturing capability, footwear sourcing may include coordination around design, colors, materials, sizing, branding and packaging.",
    },
    cta: "Discuss a Footwear Requirement",
  },
  {
    slug: "sports-fitness",
    name: "Sports & Fitness",
    description: "Fitness equipment, team sports, cricket, football, hockey, boxing and martial arts products.",
    image: catSports,
    eyebrow: "Sports & Fitness",
    headline: "Sports & Fitness Sourcing",
    intro:
      "ESS helps international buyers explore sourcing options for fitness equipment, team and field sports products, combat sports gear and sports apparel through suitable manufacturing partners in Pakistan.",
    metaTitle: "Sports & Fitness Products Sourcing from Pakistan | ESS",
    metaDescription:
      "Source fitness equipment, cricket, football and hockey products, boxing gloves, martial arts uniforms and teamwear from Pakistan with ESS.",
    groups: [
      { title: "Fitness Equipment", items: ["Strength Training Equipment", "Cardio Equipment", "Fitness Accessories", "General Fitness Gear"] },
      { title: "Team & Field Sports", items: ["Football Products", "Cricket Equipment", "Hockey Equipment", "Team Sports Equipment"] },
      { title: "Combat & Martial Arts", items: ["Boxing Gloves", "Martial Arts Uniforms", "Protective Equipment"] },
      { title: "Sports Apparel", items: ["Sports Clothing", "Teamwear", "Training Apparel"] },
    ],
    cta: "Discuss a Sports Requirement",
  },
  {
    slug: "apparel-workwear",
    name: "Apparel & Workwear",
    description: "Uniforms, workwear, safety apparel, corporate clothing, sportswear and general apparel.",
    image: catApparel,
    eyebrow: "Apparel & Workwear",
    headline: "Apparel & Workwear Sourcing",
    intro:
      "ESS helps international buyers explore apparel manufacturing options across uniforms, workwear, corporate and promotional clothing, sportswear and general fashion apparel.",
    metaTitle: "Apparel & Workwear Sourcing from Pakistan | ESS",
    metaDescription:
      "Source uniforms, workwear, safety vests, corporate wear, T-shirts, hoodies, denim and socks from Pakistan, with private-label coordination through ESS.",
    groups: [
      { title: "Workwear & Uniforms", items: ["Industrial Uniforms", "Workwear", "Safety Jackets & Vests", "Overalls", "Corporate Wear"] },
      { title: "Casual & Promotional Apparel", items: ["Promotional Apparel", "T-Shirts", "Hoodies", "Shirts"] },
      { title: "Sports & Performance", items: ["Sportswear", "Thermal Wear"] },
      { title: "Fashion & General Apparel", items: ["Women's Fashion", "Jeans", "Denim Jackets", "Socks"] },
    ],
    customization: {
      heading: "Custom Branding & Private Label",
      copy: "Available customization may include branding, colors, sizing, labeling and packaging, depending on the product and manufacturer.",
    },
    cta: "Discuss an Apparel Requirement",
  },
  {
    slug: "home-textiles",
    name: "Home Textiles",
    description: "Towels, bedding, kitchen textiles, furnishings, knitted textiles and rugs.",
    image: catHomeTextiles,
    eyebrow: "Home Textiles",
    headline: "Home Textile Sourcing",
    intro:
      "ESS helps international buyers explore home textile sourcing options across towels, bedding, furnishings, kitchen textiles, knitted home textiles and rugs.",
    metaTitle: "Home Textiles Sourcing from Pakistan | Easy Sourcing Solution",
    metaDescription:
      "Source towels, bedding, home furnishings, kitchen textiles, knitted home textiles, mats and rugs from Pakistan through ESS.",
    groups: [{ items: ["Towels", "Bedding", "Home Furnishings", "Kitchen Textiles", "Knitted Home Textiles", "Mats & Rugs"] }],
    customization: {
      heading: "Private Label & Packaging",
      copy: "Branding, labeling and packaging options can be discussed for home textile requirements. Available customization depends on the product and manufacturing partner.",
    },
    cta: "Discuss a Home Textile Requirement",
  },
  {
    slug: "bags-carry-solutions",
    name: "Bags & Carry Solutions",
    description: "Laptop bags, school bags, fashion bags, paper bags, non-woven bags and storage solutions.",
    image: catBags,
    eyebrow: "Bags & Carry Solutions",
    headline: "Bags & Carry Solutions",
    intro:
      "ESS helps international buyers explore sourcing options for laptop, school and fashion bags, paper and non-woven bags, and storage bags and covers.",
    metaTitle: "Bags Sourcing from Pakistan | Easy Sourcing Solution",
    metaDescription:
      "Source laptop bags, school bags, fashion bags, paper bags, non-woven bags and storage solutions from Pakistan, with custom branding through ESS.",
    groups: [{ items: ["Laptop Bags", "School Bags", "Fashion Bags", "Paper Bags", "Non-Woven Bags", "Storage Bags", "Storage Covers"] }],
    customization: {
      heading: "Custom Branding & Packaging",
      copy: "Available options may include design, materials, colors, logos, printed branding and packaging, depending on manufacturing capability.",
    },
    cta: "Discuss a Bag Requirement",
  },
  {
    slug: "camping-outdoor",
    name: "Camping & Outdoor",
    description: "Tents, sleeping bags, backpacks, outdoor furniture, cookware and accessories.",
    image: catCamping,
    eyebrow: "Camping & Outdoor",
    headline: "Camping & Outdoor Products",
    intro:
      "ESS helps international buyers explore sourcing options for tents, sleeping bags, hiking backpacks, camping furniture, outdoor cookware, tools and accessories.",
    metaTitle: "Camping & Outdoor Products Sourcing from Pakistan | ESS",
    metaDescription:
      "Source tents, sleeping bags, hiking backpacks, camping furniture, outdoor cookware and accessories from Pakistan through ESS.",
    groups: [{ items: ["Tents", "Sleeping Bags", "Hiking Backpacks", "Camping Furniture", "Outdoor Cookware", "Outdoor Tools", "Outdoor Accessories"] }],
    cta: "Discuss an Outdoor Product Requirement",
  },
  {
    slug: "grooming-products",
    name: "Grooming Products",
    description: "Razors, shaving accessories and beard-grooming products.",
    image: catGrooming,
    eyebrow: "Grooming Products",
    headline: "Grooming Product Sourcing",
    intro:
      "ESS helps international buyers explore sourcing options for shaving blades, razors, disposable razor systems, shaving accessories and beard grooming tools.",
    metaTitle: "Grooming Products Sourcing from Pakistan | ESS",
    metaDescription:
      "Source shaving blades, razors, disposable razor systems, shaving accessories and beard grooming tools from Pakistan through ESS.",
    groups: [{ items: ["Shaving Blades", "Shaving Accessories", "Razors", "Disposable Razor Systems", "Beard Grooming Tools"] }],
    cta: "Discuss a Grooming Product Requirement",
  },
  {
    slug: "household-products",
    name: "Household Products",
    description: "Kitchenware, storage, cleaning, laundry, tableware and household accessories.",
    image: catHousehold,
    eyebrow: "Household Products",
    headline: "Household Product Sourcing",
    intro:
      "ESS helps international buyers explore sourcing options for kitchenware, storage, cleaning and laundry products, tableware, organization products and household accessories.",
    metaTitle: "Household Products Sourcing from Pakistan | ESS",
    metaDescription:
      "Source kitchenware, storage containers, cleaning and laundry products, tableware and home organization products from Pakistan through ESS.",
    groups: [{ items: ["Kitchenware", "Storage Containers", "Cleaning Products", "Laundry Products", "Home Organization Products", "Tableware", "Household Accessories", "Small Furniture & Organizers"] }],
    cta: "Discuss a Household Requirement",
  },
  {
    slug: "plastic-products",
    name: "Plastic Products",
    description: "Food containers, utensils, cutting boards, trays, baskets and organizers.",
    image: catPlastic,
    eyebrow: "Plastic Products",
    headline: "Plastic Product Sourcing",
    intro:
      "ESS helps international buyers explore sourcing options for plastic food storage containers, utensils and cutlery, cutting boards, trays, storage baskets and organizers.",
    metaTitle: "Plastic Products Sourcing from Pakistan | ESS",
    metaDescription:
      "Source plastic food storage containers, utensils, cutting boards, trays, storage baskets and organizers from Pakistan through ESS.",
    groups: [{ items: ["Food Storage Containers", "Plastic Utensils & Cutlery", "Cutting Boards", "Trays", "Storage Baskets", "Organizers"] }],
    cta: "Discuss a Plastic Product Requirement",
  },
  {
    slug: "food-ingredients-condiments",
    name: "Food Ingredients & Condiments",
    description: "Spices, salts, sauces, condiments, dried foods and culinary ingredients.",
    image: catFood,
    eyebrow: "Food Ingredients & Condiments",
    headline: "Food Ingredients & Condiments",
    intro:
      "ESS helps international buyers explore sourcing options for spices and seasonings, sauces and condiments, cooking ingredients and dried products.",
    metaTitle: "Food Ingredients & Condiments Sourcing from Pakistan | ESS",
    metaDescription:
      "Source spices, salt products, spice blends, sauces, chutneys, pickles, cooking pastes, dried foods and nuts from Pakistan through ESS.",
    groups: [
      { title: "Spices & Seasonings", items: ["Individual Spices", "Salt Products", "Spice Blends"] },
      { title: "Sauces & Condiments", items: ["Sauces", "Chutneys", "Hot Sauces", "Marinades", "Pickles"] },
      { title: "Cooking Ingredients", items: ["Cooking Pastes", "Baking & Culinary Ingredients"] },
      { title: "Dried Products", items: ["Dried Foods", "Nuts"] },
    ],
    cta: "Discuss a Food Sourcing Requirement",
  },
];

export const getCategory = (slug: string) => productCategories.find((c) => c.slug === slug);
