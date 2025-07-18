import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Calendar, DollarSign, Target } from "lucide-react";
import { DemandPrediction } from "@/data/cropPredictions";

interface DemandPredictionsCardProps {
  demandPredictions: DemandPrediction[];
}

const DemandPredictionsCard = ({ demandPredictions }: DemandPredictionsCardProps) => {
  return (
    <Card className="bg-gradient-to-br from-card to-card/80 border-primary/10 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
          🔮 Future Demand Predictions
        </CardTitle>
        <p className="text-sm text-muted-foreground">Plant now for upcoming high-demand periods</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {demandPredictions.map((prediction, index) => (
          <div
            key={prediction.crop}
            className="p-4 rounded-lg bg-card/50 border border-border/50 hover:border-primary/20 transition-all duration-200"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl mt-1">{prediction.emoji}</span>
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-foreground text-lg">{prediction.crop}</h4>
                    <p className="text-sm text-muted-foreground">{prediction.reason}</p>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">
                    {prediction.demandIncrease} demand
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                    <Calendar className="w-4 h-4 text-primary" />
                    <div>
                      <p className="font-medium">Peak Demand</p>
                      <p className="text-xs text-muted-foreground">{prediction.demandPeriod}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    <div>
                      <p className="font-medium">Expected Price</p>
                      <p className="text-xs text-emerald-600 font-semibold">{prediction.expectedPrice}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                  <Target className="w-4 h-4 text-primary" />
                  <div>
                    <p className="font-medium text-sm text-primary">Action Required:</p>
                    <p className="text-sm text-foreground">{prediction.actionAdvice}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default DemandPredictionsCard;