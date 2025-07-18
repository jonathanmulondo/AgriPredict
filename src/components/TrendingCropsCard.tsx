import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { TrendingCrop } from "@/data/cropPredictions";

interface TrendingCropsCardProps {
  trendingCrops: TrendingCrop[];
}

const TrendingCropsCard = ({ trendingCrops }: TrendingCropsCardProps) => {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-emerald-500" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "down":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className="bg-gradient-to-br from-card to-card/80 border-primary/10 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
          📈 Market Trending Crops
        </CardTitle>
        <p className="text-sm text-muted-foreground">Current market prices and trends</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {trendingCrops.map((crop, index) => (
          <div
            key={crop.crop}
            className="flex items-center justify-between p-3 rounded-lg bg-card/50 border border-border/50 hover:border-primary/20 transition-all duration-200"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{crop.emoji}</span>
              <div>
                <h4 className="font-semibold text-foreground">{crop.crop}</h4>
                <p className="text-xs text-muted-foreground">{crop.reason}</p>
              </div>
            </div>
            <div className="text-right space-y-1">
              <div className="flex items-center gap-2">
                {getTrendIcon(crop.trend)}
                <span className="font-semibold text-sm">{crop.currentPrice}</span>
              </div>
              <Badge variant="outline" className={`text-xs ${getTrendColor(crop.trend)}`}>
                {crop.marketDemand} demand
              </Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default TrendingCropsCard;