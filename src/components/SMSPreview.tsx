import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Wifi, WifiOff, Send } from "lucide-react";

interface CropPrediction {
  crop: string;
  confidence: number;
  action: string;
  sellTime?: string;
}

interface SMSPreviewProps {
  predictions: CropPrediction[];
  isOnline?: boolean;
}

const SMSPreview = ({ predictions, isOnline = true }: SMSPreviewProps) => {
  const generateSMSMessage = () => {
    const topPredictions = predictions.slice(0, 3);
    let message = "Today's recommendations: ";
    
    topPredictions.forEach((pred, index) => {
      message += `${index + 1}) ${pred.crop} (${pred.confidence}% confident) - ${pred.action}`;
      if (pred.sellTime) {
        message += `, Best to sell: ${pred.sellTime}`;
      }
      if (index < topPredictions.length - 1) message += ". ";
    });
    
    message += ". Weather looks favorable! - AgriPredict Uganda";
    return message;
  };

  const smsMessage = generateSMSMessage();
  const characterCount = smsMessage.length;
  const smsCount = Math.ceil(characterCount / 160);

  return (
    <div className="space-y-4">
      <Card className="p-4 bg-gradient-card shadow-card">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">SMS Backup</h3>
          </div>
          <div className="flex items-center gap-2">
            {isOnline ? (
              <Badge variant="outline" className="text-success">
                <Wifi className="h-3 w-3 mr-1" />
                Online
              </Badge>
            ) : (
              <Badge variant="destructive">
                <WifiOff className="h-3 w-3 mr-1" />
                Offline
              </Badge>
            )}
          </div>
        </div>
        
        <div className="bg-muted/50 rounded-lg p-3 mb-3">
          <div className="text-sm text-muted-foreground mb-2">Message Preview:</div>
          <div className="text-sm text-foreground leading-relaxed font-mono">
            {smsMessage}
          </div>
        </div>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{characterCount} characters • {smsCount} SMS</span>
          <div className="flex items-center gap-1">
            <Send className="h-3 w-3" />
            <span>Ready to send</span>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-gradient-card shadow-card">
        <h4 className="font-semibold text-foreground mb-2">SMS Status</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Last sent:</span>
            <span className="text-foreground">Today, 6:00 AM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Next scheduled:</span>
            <span className="text-foreground">Tomorrow, 6:00 AM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery status:</span>
            <Badge variant="outline" className="text-success">Delivered</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SMSPreview;