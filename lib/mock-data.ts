export interface PropertyValuation {
  land_value: number;
  building_value: number;
  improvement_value: number;
  market_appreciation: number;
  assessed_total: number;
  valuation_date: string;
  appraiser: string;
}

export interface RentalAnalysis {
  gross_rent_monthly: number;
  property_mgmt_fee: number;
  insurance_monthly: number;
  property_tax_monthly: number;
  maintenance_monthly: number;
  net_rent_monthly: number;
}

export interface TokenDetails {
  token_standard: string;
  blockchain: string;
  contract_address: string;
  rent_start_date: string;
}

export interface Property {
  id: string;
  name: string;
  location: string;
  address: string;
  total_value: number;
  token_price: number;
  apy: number;
  total_tokens: number;
  sold_tokens: number;
  tags: string[];
  image_url: string;
  gallery: string[];
  description: string;
  highlights: string[];
  property_type: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lot_size: number;
  year_built: number;
  monthly_rent: number;
  deal_deadline: string;
  valuation: PropertyValuation;
  rental_analysis: RentalAnalysis;
  token_details: TokenDetails;
}

export const properties: Property[] = [
  {
    id: "prop-001",
    name: "底特律现代化联排别墅",
    location: "Detroit, MI",
    address: "1234 Woodward Ave, Detroit, MI 48226",
    total_value: 250000,
    token_price: 50,
    apy: 12.4,
    total_tokens: 5000,
    sold_tokens: 4250,
    tags: ["高收益", "稳定租约"],
    image_url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    ],
    description: "位于底特律核心区域的现代化联排别墅，已签订3年长期租约，租金回报稳定。该物业经过全面翻新，配备现代化厨房和智能家居系统。周边交通便利，距离市中心仅15分钟车程。",
    highlights: ["已签3年长期租约", "2019年全面翻新", "智能家居系统", "距市中心15分钟"],
    property_type: "联排别墅",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    lot_size: 3200,
    year_built: 2019,
    monthly_rent: 2200,
    deal_deadline: "2026-04-15T23:59:59Z",
    valuation: {
      land_value: 45000,
      building_value: 168000,
      improvement_value: 32000,
      market_appreciation: 5000,
      assessed_total: 250000,
      valuation_date: "2025-12-15",
      appraiser: "Knight Frank 国际评估",
    },
    rental_analysis: {
      gross_rent_monthly: 2200,
      property_mgmt_fee: 176,
      insurance_monthly: 120,
      property_tax_monthly: 210,
      maintenance_monthly: 110,
      net_rent_monthly: 1584,
    },
    token_details: {
      token_standard: "ERC-20",
      blockchain: "Ethereum (Gnosis Chain)",
      contract_address: "0x3a1e...8f4d",
      rent_start_date: "2026-05-01",
    },
  },
  {
    id: "prop-002",
    name: "芝加哥湖景公寓",
    location: "Chicago, IL",
    address: "5678 Lake Shore Dr, Chicago, IL 60615",
    total_value: 420000,
    token_price: 50,
    apy: 10.8,
    total_tokens: 8400,
    sold_tokens: 6720,
    tags: ["湖景房", "高增值"],
    image_url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
    ],
    description: "紧邻密歇根湖畔的豪华公寓，享有无敌湖景，年均增值率超8%。现代简约装修风格，配备高端家电和中央空调系统。社区设施齐全，包括健身房、游泳池和24小时安保。",
    highlights: ["无敌密歇根湖景", "年均增值8%+", "社区游泳池+健身房", "24小时安保"],
    property_type: "豪华公寓",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    lot_size: 0,
    year_built: 2021,
    monthly_rent: 3200,
    deal_deadline: "2026-04-10T23:59:59Z",
    valuation: {
      land_value: 0,
      building_value: 350000,
      improvement_value: 55000,
      market_appreciation: 15000,
      assessed_total: 420000,
      valuation_date: "2025-11-20",
      appraiser: "CBRE 全球评估",
    },
    rental_analysis: {
      gross_rent_monthly: 3200,
      property_mgmt_fee: 256,
      insurance_monthly: 180,
      property_tax_monthly: 380,
      maintenance_monthly: 160,
      net_rent_monthly: 2224,
    },
    token_details: {
      token_standard: "ERC-20",
      blockchain: "Ethereum (Gnosis Chain)",
      contract_address: "0x7b2c...d91e",
      rent_start_date: "2026-04-15",
    },
  },
  {
    id: "prop-003",
    name: "迈阿密海滨度假屋",
    location: "Miami, FL",
    address: "910 Ocean Dr, Miami Beach, FL 33139",
    total_value: 680000,
    token_price: 50,
    apy: 9.2,
    total_tokens: 13600,
    sold_tokens: 10880,
    tags: ["海景房", "度假租赁"],
    image_url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
      "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&q=80",
    ],
    description: "迈阿密南海滩顶级度假屋，Airbnb短租年化回报高达9.2%。独立泳池、私家花园，步行3分钟到海滩。旺季入住率95%以上，是短租市场上最抢手的标的之一。",
    highlights: ["步行3分钟到海滩", "独立泳池+私家花园", "旺季入住率95%+", "Airbnb超级房东"],
    property_type: "海滨别墅",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2600,
    lot_size: 5400,
    year_built: 2022,
    monthly_rent: 5500,
    deal_deadline: "2026-04-20T23:59:59Z",
    valuation: {
      land_value: 220000,
      building_value: 380000,
      improvement_value: 65000,
      market_appreciation: 15000,
      assessed_total: 680000,
      valuation_date: "2026-01-10",
      appraiser: "JLL 国际评估",
    },
    rental_analysis: {
      gross_rent_monthly: 5500,
      property_mgmt_fee: 550,
      insurance_monthly: 320,
      property_tax_monthly: 520,
      maintenance_monthly: 280,
      net_rent_monthly: 3830,
    },
    token_details: {
      token_standard: "ERC-20",
      blockchain: "Ethereum (Gnosis Chain)",
      contract_address: "0xf4a8...2c7b",
      rent_start_date: "2026-05-15",
    },
  },
  {
    id: "prop-004",
    name: "奥斯汀科技园区公寓",
    location: "Austin, TX",
    address: "2200 E Riverside Dr, Austin, TX 78741",
    total_value: 350000,
    token_price: 50,
    apy: 11.5,
    total_tokens: 7000,
    sold_tokens: 6300,
    tags: ["科技区", "高需求"],
    image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80",
    ],
    description: "毗邻特斯拉工厂和苹果园区，租客排队等待，空置率为零。现代化装修，开放式厨房，落地窗采光极佳。周边有大量科技公司，租赁需求旺盛。",
    highlights: ["毗邻特斯拉+苹果园区", "零空置率", "落地窗极佳采光", "科技人才聚集区"],
    property_type: "现代公寓",
    bedrooms: 2,
    bathrooms: 1,
    sqft: 950,
    lot_size: 0,
    year_built: 2020,
    monthly_rent: 2800,
    deal_deadline: "2026-04-08T23:59:59Z",
    valuation: {
      land_value: 0,
      building_value: 290000,
      improvement_value: 45000,
      market_appreciation: 15000,
      assessed_total: 350000,
      valuation_date: "2025-11-05",
      appraiser: "Cushman & Wakefield 评估",
    },
    rental_analysis: {
      gross_rent_monthly: 2800,
      property_mgmt_fee: 224,
      insurance_monthly: 140,
      property_tax_monthly: 260,
      maintenance_monthly: 140,
      net_rent_monthly: 2036,
    },
    token_details: {
      token_standard: "ERC-20",
      blockchain: "Ethereum (Gnosis Chain)",
      contract_address: "0xc5d9...6e3a",
      rent_start_date: "2026-04-20",
    },
  },
  {
    id: "prop-005",
    name: "亚特兰大多户型投资楼",
    location: "Atlanta, GA",
    address: "456 Peachtree St NE, Atlanta, GA 30308",
    total_value: 520000,
    token_price: 50,
    apy: 13.1,
    total_tokens: 10400,
    sold_tokens: 7280,
    tags: ["超高收益", "多户型"],
    image_url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    ],
    description: "亚特兰大热门区域的4单元多户型物业，满租运营，现金流极佳。每个单元独立计量水电，管理成本低。距地铁站步行5分钟，周边商业配套完善。",
    highlights: ["4单元满租运营", "独立水电计量", "步行5分钟到地铁", "现金流极佳"],
    property_type: "多户型公寓",
    bedrooms: 8,
    bathrooms: 4,
    sqft: 3200,
    lot_size: 4800,
    year_built: 2018,
    monthly_rent: 4800,
    deal_deadline: "2026-05-01T23:59:59Z",
    valuation: {
      land_value: 95000,
      building_value: 355000,
      improvement_value: 55000,
      market_appreciation: 15000,
      assessed_total: 520000,
      valuation_date: "2025-12-01",
      appraiser: "Colliers International 评估",
    },
    rental_analysis: {
      gross_rent_monthly: 4800,
      property_mgmt_fee: 384,
      insurance_monthly: 260,
      property_tax_monthly: 400,
      maintenance_monthly: 240,
      net_rent_monthly: 3516,
    },
    token_details: {
      token_standard: "ERC-20",
      blockchain: "Ethereum (Gnosis Chain)",
      contract_address: "0xa8e2...4f9c",
      rent_start_date: "2026-06-01",
    },
  },
  {
    id: "prop-006",
    name: "克利夫兰翻新独栋别墅",
    location: "Cleveland, OH",
    address: "789 Euclid Ave, Cleveland, OH 44114",
    total_value: 180000,
    token_price: 50,
    apy: 14.6,
    total_tokens: 3600,
    sold_tokens: 3240,
    tags: ["超高收益", "低门槛"],
    image_url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80",
    ],
    description: "全面翻新的独栋别墅，$50即可起投，年化收益高达14.6%。新屋顶、新暖通系统、新电气线路，预计使用寿命30年+。位于正在崛起的社区，增值潜力巨大。",
    highlights: ["$50低门槛起投", "14.6%超高年化", "全面翻新30年寿命", "崛起社区增值潜力"],
    property_type: "独栋别墅",
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1400,
    lot_size: 4000,
    year_built: 2017,
    monthly_rent: 1800,
    deal_deadline: "2026-04-05T23:59:59Z",
    valuation: {
      land_value: 30000,
      building_value: 115000,
      improvement_value: 30000,
      market_appreciation: 5000,
      assessed_total: 180000,
      valuation_date: "2025-10-20",
      appraiser: "Savills 国际评估",
    },
    rental_analysis: {
      gross_rent_monthly: 1800,
      property_mgmt_fee: 144,
      insurance_monthly: 95,
      property_tax_monthly: 165,
      maintenance_monthly: 90,
      net_rent_monthly: 1306,
    },
    token_details: {
      token_standard: "ERC-20",
      blockchain: "Ethereum (Gnosis Chain)",
      contract_address: "0xd1b7...3e5f",
      rent_start_date: "2026-04-10",
    },
  },
];

export const activityNames = [
  "0x71a3...f29d",
  "0x8b2e...41cc",
  "0xd4f7...8a12",
  "0x3c9e...67bb",
  "0xa1b5...c3d8",
  "0x6e7f...9a0b",
  "0xf2c4...5d6e",
  "0x9d8c...b7a2",
  "0x4e5f...1c3d",
  "0x7a6b...e9f0",
];

export function generateActivityMessage() {
  const name = activityNames[Math.floor(Math.random() * activityNames.length)];
  const property = properties[Math.floor(Math.random() * properties.length)];
  const amount = Math.floor(Math.random() * 50) + 5;
  return {
    name,
    property: property.name,
    location: property.location,
    amount,
  };
}
