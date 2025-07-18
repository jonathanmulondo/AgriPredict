export interface CropPrediction {
  crop: string;
  confidence: number;
  reason: string;
  action: string;
  emoji: string;
  sellTime?: string;
}

export const cropPredictions: CropPrediction[] = [
  {
    crop: "Maize",
    confidence: 92,
    reason: "Ideal rainfall expected this month",
    action: "Plant now",
    emoji: "🌽",
    sellTime: "December (harvest season)"
  },
  {
    crop: "Beans",
    confidence: 87,
    reason: "Perfect temperature range forecast",
    action: "Plant in 1 week",
    emoji: "🫘",
    sellTime: "November (high demand)"
  },
  {
    crop: "Coffee",
    confidence: 84,
    reason: "Favorable altitude and climate conditions",
    action: "Plant now",
    emoji: "☕",
    sellTime: "March-April (export season)"
  },
  {
    crop: "Cassava",
    confidence: 78,
    reason: "Drought-resistant and soil conditions good",
    action: "Consider planting",
    emoji: "🥔",
    sellTime: "Year-round (stable market)"
  },
  {
    crop: "Sweet Potato",
    confidence: 75,
    reason: "Good soil moisture and nutrients",
    action: "Plant in 2 weeks",
    emoji: "🍠",
    sellTime: "October (peak prices)"
  },
  {
    crop: "Groundnuts",
    confidence: 71,
    reason: "Adequate rainfall for growth cycle",
    action: "Wait 3 weeks",
    emoji: "🥜",
    sellTime: "January (post-harvest premium)"
  },
  {
    crop: "Bananas",
    confidence: 68,
    reason: "Consistent moisture levels predicted",
    action: "Consider planting",
    emoji: "🍌",
    sellTime: "September (festival season)"
  }
];