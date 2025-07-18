export interface CropPrediction {
  crop: string;
  confidence: number;
  reason: string;
  action: string;
  emoji: string;
  sellTime?: string;
  marketPrice?: string; // Added field
  profitPotential?: string; // Added field
  weatherFactors?: string; // Added field
  demandForecast?: string; // Added field
  yieldPerHectare?: string; // Added field
}

export interface TrendingCrop {
  crop: string;
  emoji: string;
  currentPrice: string;
  trend: "up" | "down" | "stable";
  marketDemand: string;
  reason: string;
}

export interface DemandPrediction {
  crop: string;
  emoji: string;
  demandPeriod: string;
  plantNowFor: string;
  expectedPrice: string;
  demandIncrease: string;
  reason: string;
  actionAdvice: string;
}

export interface CropGestationPeriod {
  crop: string;
  emoji: string;
  period: string;
  seasons: string;
  details: string;
}

export const weeklyPredictions: CropPrediction[] = [
  {
    crop: "Maize",
    confidence: 92,
    reason: "Perfect planting conditions this week",
    action: "Plant immediately",
    emoji: "🌽",
    sellTime: "December (harvest season)",
    marketPrice: "3,800 UGX/kg",
    profitPotential: "1,200,000 UGX/ha",
    weatherFactors: "Good rainfall, optimal temperature",
    demandForecast: "High demand expected in December",
    yieldPerHectare: "2.8 tons/ha"
  },
  {
    crop: "Beans",
    confidence: 89,
    reason: "Optimal soil temperature reached",
    action: "Plant this week",
    emoji: "🫘",
    sellTime: "November (high demand)",
    marketPrice: "4,500 UGX/kg",
    profitPotential: "950,000 UGX/ha",
    weatherFactors: "Warm soil, moderate rainfall",
    demandForecast: "Peak demand in November",
    yieldPerHectare: "1.5 tons/ha"
  },
  {
    crop: "Coffee",
    confidence: 84,
    reason: "Weekly rainfall forecast ideal",
    action: "Start planting",
    emoji: "☕",
    sellTime: "March-April (export season)",
    marketPrice: "8,500 UGX/kg",
    profitPotential: "2,500,000 UGX/ha",
    weatherFactors: "Consistent rainfall, mild temperatures",
    demandForecast: "Export demand high in March-April",
    yieldPerHectare: "1.2 tons/ha"
  }
];

export const monthlyPredictions: CropPrediction[] = [
  {
    crop: "Cassava",
    confidence: 88,
    reason: "Month-long favorable conditions expected",
    action: "Plan extensive planting",
    emoji: "🥔",
    sellTime: "Year-round (stable market)",
    marketPrice: "1,200 UGX/kg",
    profitPotential: "800,000 UGX/ha",
    weatherFactors: "Drought resistant, stable moisture",
    demandForecast: "Stable demand throughout the year",
    yieldPerHectare: "3.0 tons/ha"
  },
  {
    crop: "Sweet Potato",
    confidence: 85,
    reason: "Monthly weather patterns favorable",
    action: "Plant throughout month",
    emoji: "🍠",
    sellTime: "October (peak prices)",
    marketPrice: "1,800 UGX/kg",
    profitPotential: "900,000 UGX/ha",
    weatherFactors: "Warm weather, good soil moisture",
    demandForecast: "High demand in October",
    yieldPerHectare: "2.2 tons/ha"
  },
  {
    crop: "Groundnuts",
    confidence: 78,
    reason: "Consistent monthly rainfall predicted",
    action: "Good month for planting",
    emoji: "🥜",
    sellTime: "January (post-harvest premium)",
    marketPrice: "3,200 UGX/kg",
    profitPotential: "1,100,000 UGX/ha",
    weatherFactors: "Well-drained soil, moderate rain",
    demandForecast: "Best prices in January",
    yieldPerHectare: "1.8 tons/ha"
  },
  {
    crop: "Bananas",
    confidence: 75,
    reason: "Stable monthly conditions",
    action: "Consider planting",
    emoji: "🍌",
    sellTime: "September (festival season)",
    marketPrice: "2,000 UGX/kg",
    profitPotential: "700,000 UGX/ha",
    weatherFactors: "Consistent rainfall, humid climate",
    demandForecast: "Festival season demand in September",
    yieldPerHectare: "2.5 tons/ha"
  }
];

export const trendingCrops: TrendingCrop[] = [
  {
    crop: "Tomatoes",
    emoji: "🍅",
    currentPrice: "3,500 UGX/kg",
    trend: "up",
    marketDemand: "High",
    reason: "Restaurant demand increased"
  },
  {
    crop: "Onions",
    emoji: "🧅",
    currentPrice: "2,800 UGX/kg",
    trend: "up",
    marketDemand: "Very High",
    reason: "Export opportunities opened"
  },
  {
    crop: "Carrots",
    emoji: "🥕",
    currentPrice: "2,200 UGX/kg",
    trend: "stable",
    marketDemand: "Moderate",
    reason: "Steady local consumption"
  },
  {
    crop: "Cabbage",
    emoji: "🥬",
    currentPrice: "1,800 UGX/kg",
    trend: "down",
    marketDemand: "Low",
    reason: "Oversupply in market"
  }
];

export const demandPredictions: DemandPrediction[] = [
  {
    crop: "Irish Potatoes",
    emoji: "🥔",
    demandPeriod: "December - February",
    plantNowFor: "Holiday season demand",
    expectedPrice: "4,200 UGX/kg",
    demandIncrease: "+45%",
    reason: "Christmas & New Year celebrations drive consumption",
    actionAdvice: "Plant now for December harvest"
  },
  {
    crop: "Onions",
    emoji: "🧅",
    demandPeriod: "January - March",
    plantNowFor: "Export & local demand surge",
    expectedPrice: "3,800 UGX/kg",
    demandIncrease: "+35%",
    reason: "Export contracts + wedding season cooking",
    actionAdvice: "Plant immediately for peak prices"
  },
  {
    crop: "Tomatoes",
    emoji: "🍅",
    demandPeriod: "November - January",
    plantNowFor: "Processing industry demand",
    expectedPrice: "4,500 UGX/kg",
    demandIncrease: "+50%",
    reason: "Sauce factories increase production for holidays",
    actionAdvice: "Start planting for November harvest"
  },
  {
    crop: "Cabbage",
    emoji: "🥬",
    demandPeriod: "October - December",
    plantNowFor: "Fresh market demand",
    expectedPrice: "2,800 UGX/kg",
    demandIncrease: "+30%",
    reason: "School feeding programs & hotel industry recovery",
    actionAdvice: "Plant within 2 weeks"
  },
  {
    crop: "Carrots",
    emoji: "🥕",
    demandPeriod: "February - April",
    plantNowFor: "Export opportunities",
    expectedPrice: "3,200 UGX/kg",
    demandIncrease: "+40%",
    reason: "New export deals with Kenya & South Sudan",
    actionAdvice: "Plant now for February harvest"
  }
];

export const cropGestationPeriods: CropGestationPeriod[] = [
  {
    crop: "Maize",
    emoji: "🌽",
    period: "3-4 months",
    seasons: "2 seasons per year",
    details: "Plant-to-harvest: 90-120 days"
  },
  {
    crop: "Beans",
    emoji: "🫘",
    period: "2-3 months",
    seasons: "2-3 seasons per year",
    details: "Fast growing, 60-90 days"
  },
  {
    crop: "Coffee",
    emoji: "☕",
    period: "3-4 years",
    seasons: "Once established, yearly harvest",
    details: "Initial investment, long-term returns"
  },
  {
    crop: "Cassava",
    emoji: "🥔",
    period: "8-12 months",
    seasons: "1 season per year",
    details: "Drought resistant, can extend to 18 months"
  },
  {
    crop: "Sweet Potato",
    emoji: "🍠",
    period: "3-4 months",
    seasons: "2 seasons per year",
    details: "Vines can be replanted continuously"
  },
  {
    crop: "Groundnuts",
    emoji: "🥜",
    period: "3-5 months",
    seasons: "1-2 seasons per year",
    details: "Depends on variety: 90-150 days"
  },
  {
    crop: "Bananas",
    emoji: "🍌",
    period: "9-12 months",
    seasons: "Continuous production",
    details: "First harvest 9-12 months, then ongoing"
  },
  {
    crop: "Tomatoes",
    emoji: "🍅",
    period: "3-4 months",
    seasons: "2-3 seasons per year",
    details: "90-120 days, can succession plant"
  }
];