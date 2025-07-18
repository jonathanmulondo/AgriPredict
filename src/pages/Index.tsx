import { useState } from "react";
import { TabsContent } from "@/components/ui/tabs";
import DateHeader from "@/components/DateHeader";
import CropPredictionCard from "@/components/CropPredictionCard";
import SMSPreview from "@/components/SMSPreview";
import SettingsPanel from "@/components/SettingsPanel";
import NavigationTabs from "@/components/NavigationTabs";
import { cropPredictions } from "@/data/cropPredictions";

const Index = () => {
  const [activeTab, setActiveTab] = useState("crops");

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto">
        {/* Header with date and weather */}
        <div className="p-4 pb-2">
          <DateHeader />
        </div>

        {/* Main content area */}
        <div className="px-4 pb-20">
          {activeTab === "crops" && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">Today's Crop Predictions</h2>
                <p className="text-muted-foreground">AI-powered recommendations ranked by confidence</p>
              </div>
              {cropPredictions.map((prediction, index) => (
                <CropPredictionCard
                  key={prediction.crop}
                  prediction={prediction}
                  index={index}
                />
              ))}
            </div>
          )}

          {activeTab === "sms" && (
            <div>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">SMS Backup Service</h2>
                <p className="text-muted-foreground">Offline access via SMS delivery</p>
              </div>
              <SMSPreview predictions={cropPredictions} isOnline={true} />
            </div>
          )}

          {activeTab === "settings" && (
            <div>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">Settings</h2>
                <p className="text-muted-foreground">Configure your AgriPredict experience</p>
              </div>
              <SettingsPanel />
            </div>
          )}
        </div>

        {/* Bottom navigation */}
        <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
};

export default Index;
