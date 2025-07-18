import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Wifi, WifiOff, Send } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";

interface CropPrediction {
  crop: string;
  confidence: number;
  action: string;
  sellTime?: string;
}

interface SMSPreviewProps {
  predictions: CropPrediction[];
  isOnline?: boolean;
  defaultLanguage?: string;
}

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "lg", label: "Luganda" },
  { code: "sw", label: "Swahili" },
];

const SMSPreview = ({ predictions, isOnline = true, defaultLanguage = "en" }: SMSPreviewProps) => {
  const [smsLanguage, setSmsLanguage] = useState(defaultLanguage);
  const { t, i18n } = useTranslation();

  // Temporarily switch language for SMS preview
  const getSmsT = (key: string, options?: any) => i18n.getFixedT(smsLanguage)(key, options);

  const generateSMSMessage = () => {
    // Group crops by action
    const groups = {
      now: [],
      week: [],
      month: [],
      other: []
    };
    predictions.slice(0, 6).forEach(pred => {
      let actionKey = '';
      if (pred.action.toLowerCase().includes('immediately')) actionKey = 'now';
      else if (pred.action.toLowerCase().includes('this week')) actionKey = 'week';
      else if (pred.action.toLowerCase().includes('month')) actionKey = 'month';
      else actionKey = 'other';
      groups[actionKey].push(pred);
    });
    let lines = [getSmsT('smsIntro')];
    const addGroup = (group, labelKey) => {
      if (groups[group].length === 0) return;
      lines.push(getSmsT(labelKey));
      groups[group].forEach(pred => {
        let sellTime = pred.sellTime;
        if (sellTime && (smsLanguage === 'lg' || smsLanguage === 'sw')) {
          const months = i18n.getFixedT(smsLanguage)('months', { returnObjects: true });
          if (typeof months === 'object' && months) {
            Object.entries(months).forEach(([en, local]) => {
              if (sellTime.includes(en)) sellTime = sellTime.replace(en, local as string);
            });
          }
          const harvestSeason = getSmsT('harvestSeason');
          if (sellTime.includes('harvest season')) sellTime = sellTime.replace('harvest season', String(harvestSeason));
          const highDemand = getSmsT('highDemand');
          if (sellTime.includes('high demand')) sellTime = sellTime.replace('high demand', String(highDemand));
        }
        let cropName = getSmsT(`crops.${pred.crop}`);
        cropName = String(cropName);
        if (!cropName || cropName === `crops.${pred.crop}`) cropName = pred.crop;
        let sell = sellTime ? getSmsT('smsSellTime', { sellTime: String(sellTime).trim() }) : "";
        lines.push(`- ${cropName}${sell ? ' | ' + sell : ''}`);
      });
    };
    addGroup('now', 'smsGrowNow');
    addGroup('week', 'smsGrowThisWeek');
    addGroup('month', 'smsGrowThisMonth');
    lines.push(getSmsT('smsFooter'));
    return lines.join("\n");
  };

  const smsMessage = generateSMSMessage();
  const characterCount = smsMessage.length;
  const smsCount = Math.ceil(characterCount / 160);

  return (
    <div className="space-y-4">
      {/* SMS language selector */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs text-muted-foreground">SMS Language:</span>
        <select
          value={smsLanguage}
          onChange={e => setSmsLanguage(e.target.value)}
          className="p-1 rounded border border-border bg-card text-foreground text-xs"
        >
          {LANGUAGES.map(lang => (
            <option key={lang.code} value={lang.code}>{lang.label}</option>
          ))}
        </select>
      </div>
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
          <pre className="text-sm text-foreground leading-relaxed font-mono whitespace-pre-wrap">
            {smsMessage}
          </pre>
        </div>
        
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{characterCount} characters • {smsCount} SMS</span>
          <div className="flex items-center gap-1">
            <Send className="h-3 w-3" />
            <span>Ready to send</span>
          </div>
        </div>
      </Card>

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
    </div>
  );
};

export default SMSPreview;