import { useState } from "react";
import { TabsContent } from "@/components/ui/tabs";
import DateHeader from "@/components/DateHeader";
import CropPredictionCard from "@/components/CropPredictionCard";
import SMSPreview from "@/components/SMSPreview";
import SettingsPanel from "@/components/SettingsPanel";
import NavigationTabs from "@/components/NavigationTabs";
import TrendingCropsCard from "@/components/TrendingCropsCard";
import CropGestationCard from "@/components/CropGestationCard";
import DemandPredictionsCard from "@/components/DemandPredictionsCard";
import { weeklyPredictions, monthlyPredictions, trendingCrops, cropGestationPeriods, demandPredictions } from "@/data/cropPredictions";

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
            <div className="space-y-6">
              {/* This Week's Predictions */}
              <div>
                <div className="text-center mb-4">
                  <h2 className="text-2xl font-bold text-foreground mb-2">This Week's Crop Predictions</h2>
                  <p className="text-muted-foreground">Best crops to plant this week</p>
                </div>
                <div className="space-y-3">
                  {weeklyPredictions.map((prediction, index) => (
                    <CropPredictionCard
                      key={`weekly-${prediction.crop}`}
                      prediction={prediction}
                      index={index}
                    />
                  ))}
                </div>
              </div>

              {/* This Month's Predictions */}
              <div>
                <div className="text-center mb-4">
                  <h2 className="text-2xl font-bold text-foreground mb-2">This Month's Crop Predictions</h2>
                  <p className="text-muted-foreground">Monthly planning recommendations</p>
                </div>
                <div className="space-y-3">
                  {monthlyPredictions.map((prediction, index) => (
                    <CropPredictionCard
                      key={`monthly-${prediction.crop}`}
                      prediction={prediction}
                      index={index}
                    />
                  ))}
                </div>
              </div>

              {/* Future Demand Predictions */}
              <DemandPredictionsCard demandPredictions={demandPredictions} />

              {/* Trending Market Crops */}
              <TrendingCropsCard trendingCrops={trendingCrops} />

              {/* Crop Gestation Periods */}
              <CropGestationCard gestationPeriods={cropGestationPeriods} />
            </div>
          )}

          {activeTab === "sms" && (
            <div>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">SMS Backup Service</h2>
                <p className="text-muted-foreground">Offline access via SMS delivery</p>
              </div>
              <SMSPreview predictions={[...weeklyPredictions, ...monthlyPredictions]} isOnline={true} />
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
