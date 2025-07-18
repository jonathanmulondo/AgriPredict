import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, TrendingUp } from "lucide-react";
import { DollarSign } from "lucide-react";
import { ChartContainer } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useState } from "react";

interface CropPrediction {
  crop: string;
  confidence: number;
  reason: string;
  action: string;
  emoji: string;
  sellTime?: string;
  marketPrice?: string;
  profitPotential?: string;
  weatherFactors?: string;
  demandForecast?: string;
  yieldPerHectare?: string;
}

interface CropPredictionCardProps {
  prediction: CropPrediction;
  index: number;
}

// Mock price trend data (replace with real data if available)
const mockPriceTrend = [
  { month: "Feb", price: 3500 },
  { month: "Mar", price: 3700 },
  { month: "Apr", price: 3900 },
  { month: "May", price: 3800 },
  { month: "Jun", price: 4000 },
  { month: "Jul", price: 4200 },
];

const CropPredictionCard = ({ prediction, index }: CropPredictionCardProps) => {
  const [showWhy, setShowWhy] = useState(false);
  const [feedback, setFeedback] = useState<null | 'up' | 'down'>(null);
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return "confidence-high";
    if (confidence >= 70) return "confidence-medium";
    return "confidence-low";
  };

  const getActionVariant = (action: string) => {
    if (action.toLowerCase().includes("immediately")) return "default";
    if (action.toLowerCase().includes("week")) return "secondary";
    return "outline";
  };

  return (
    <Card 
      className="p-5 bg-gradient-card shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in border border-border/50"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-start gap-4">
        <div className="text-3xl">{prediction.emoji}</div>
        
        <div className="flex-1 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-foreground">{prediction.crop}</h3>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{prediction.confidence}%</div>
              <div className="text-xs text-muted-foreground">confidence</div>
            </div>
          </div>

          {prediction.marketPrice && (
            <div className="flex items-center gap-2 text-lg font-semibold text-emerald-700">
              <span role="img" aria-label="Market Price">💰</span>
              <span>{prediction.marketPrice}</span>
            </div>
          )}
          {prediction.profitPotential && (
            <div className="flex items-center gap-2 text-base font-medium text-yellow-700">
              <span role="img" aria-label="Profit Potential">🪙</span>
              <span>{prediction.profitPotential}</span>
            </div>
          )}

          {/* Simple price trend chart */}
          <div className="my-2">
            <div className="text-xs text-muted-foreground mb-1">Price trend (last 6 months):</div>
            <div style={{ width: "100%", height: 80 }}>
              <ResponsiveContainer width="100%" height={80}>
                <LineChart data={mockPriceTrend} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[3200, 4400]} hide={true} />
                  <Tooltip formatter={v => `${v} UGX/kg`} labelFormatter={l => `Month: ${l}`} />
                  <Line type="monotone" dataKey="price" stroke="#059669" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {prediction.weatherFactors && (
            <div className="flex items-center gap-2 text-sm text-blue-700">
              <span role="img" aria-label="Weather Factors">☀️</span>
              <span>{prediction.weatherFactors}</span>
            </div>
          )}
          {prediction.demandForecast && (
            <div className="flex items-center gap-2 text-sm text-pink-700">
              <span role="img" aria-label="Demand Forecast">📈</span>
              <span>{prediction.demandForecast}</span>
            </div>
          )}
          {prediction.yieldPerHectare && (
            <div className="flex items-center gap-2 text-sm text-green-700">
              <span role="img" aria-label="Yield per Hectare">🌱</span>
              <span>{prediction.yieldPerHectare}</span>
            </div>
          )}

          <div className="space-y-2">
            <Progress 
              value={prediction.confidence} 
              className="h-2 bg-muted"
              style={{
                background: `linear-gradient(90deg, hsl(var(--${getConfidenceColor(prediction.confidence)})) 0%, hsl(var(--${getConfidenceColor(prediction.confidence)})) ${prediction.confidence}%, hsl(var(--muted)) ${prediction.confidence}%, hsl(var(--muted)) 100%)`
              }}
            />
            <p className="text-sm text-muted-foreground">{prediction.reason}</p>
          </div>

          {/* Feedback buttons */}
          <div className="mt-3 flex items-center gap-4">
            {feedback === null ? (
              <>
                <button
                  className="px-3 py-1 bg-green-100 rounded hover:bg-green-200 text-lg"
                  aria-label="Helpful"
                  onClick={() => setFeedback('up')}
                >👍</button>
                <button
                  className="px-3 py-1 bg-red-100 rounded hover:bg-red-200 text-lg"
                  aria-label="Not helpful"
                  onClick={() => setFeedback('down')}
                >👎</button>
                <span className="text-xs text-muted-foreground">Was this advice helpful?</span>
              </>
            ) : (
              <span className="text-xs text-green-700 font-semibold">Thank you for your feedback!</span>
            )}
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2">
            <Badge variant={getActionVariant(prediction.action)} className={`flex items-center gap-1
              ${getActionVariant(prediction.action) === "default" ? "bg-green-600 text-white" : ""}
              ${getActionVariant(prediction.action) === "secondary" ? "bg-yellow-400 text-black" : ""}
              ${getActionVariant(prediction.action) === "outline" ? "bg-gray-200 text-gray-800" : ""}
            `}>
              <Clock className="h-3 w-3" />
              {prediction.action}
            </Badge>
            
            {prediction.sellTime && (
              <Badge variant="outline" className="flex items-center gap-1 text-success">
                <TrendingUp className="h-3 w-3" />
                Sell: {prediction.sellTime}
              </Badge>
            )}
          </div>
          <button
            className="mt-2 px-3 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium hover:bg-blue-200"
            onClick={() => setShowWhy((v) => !v)}
          >
            {showWhy ? "Hide reason" : "Why this advice?"}
          </button>
          {showWhy && (
            <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-900">
              <div><span className="font-semibold">Reason:</span> {prediction.reason}</div>
              {prediction.weatherFactors && <div><span className="font-semibold">Weather:</span> {prediction.weatherFactors}</div>}
              {prediction.demandForecast && <div><span className="font-semibold">Demand:</span> {prediction.demandForecast}</div>}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default CropPredictionCard;