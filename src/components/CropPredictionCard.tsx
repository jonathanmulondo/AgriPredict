import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, TrendingUp } from "lucide-react";

interface CropPrediction {
  crop: string;
  confidence: number;
  reason: string;
  action: string;
  emoji: string;
  sellTime?: string;
}

interface CropPredictionCardProps {
  prediction: CropPrediction;
  index: number;
}

const CropPredictionCard = ({ prediction, index }: CropPredictionCardProps) => {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 85) return "confidence-high";
    if (confidence >= 70) return "confidence-medium";
    return "confidence-low";
  };

  const getActionVariant = (action: string) => {
    if (action.toLowerCase().includes("now")) return "default";
    if (action.toLowerCase().includes("wait") || action.toLowerCase().includes("week")) return "secondary";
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

          <div className="flex items-center justify-between flex-wrap gap-2">
            <Badge variant={getActionVariant(prediction.action)} className="flex items-center gap-1">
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
        </div>
      </div>
    </Card>
  );
};

export default CropPredictionCard;