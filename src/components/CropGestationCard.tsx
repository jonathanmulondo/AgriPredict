import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar } from "lucide-react";
import { CropGestationPeriod } from "@/data/cropPredictions";

interface CropGestationCardProps {
  gestationPeriods: CropGestationPeriod[];
}

const CropGestationCard = ({ gestationPeriods }: CropGestationCardProps) => {
  return (
    <Card className="bg-gradient-to-br from-card to-card/80 border-primary/10 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
          📚 Crop Growing Guide
        </CardTitle>
        <p className="text-sm text-muted-foreground">Growing periods and harvest timing</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {gestationPeriods.map((crop, index) => (
          <div
            key={crop.crop}
            className="p-4 rounded-lg bg-card/50 border border-border/50 hover:border-primary/20 transition-all duration-200"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl mt-1">{crop.emoji}</span>
              <div className="flex-1 space-y-2">
                <h4 className="font-semibold text-foreground">{crop.crop}</h4>
                
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span className="font-medium">{crop.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">{crop.seasons}</span>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                  {crop.details}
                </p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default CropGestationCard;