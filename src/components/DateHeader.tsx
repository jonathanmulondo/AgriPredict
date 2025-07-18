import { Calendar, CloudSun, Droplets } from "lucide-react";
import { Card } from "@/components/ui/card";

const DateHeader = () => {
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-UG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const currentSeason = getCurrentSeason();
  const weather = {
    temperature: "28°C",
    condition: "Partly Cloudy",
    humidity: "75%",
  };

  return (
    <Card className="bg-gradient-primary text-primary-foreground p-6 shadow-elevated border-0">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-6 w-6" />
          <div>
            <h1 className="text-2xl font-bold">AgriPredict Uganda</h1>
            <p className="text-primary-foreground/90 text-sm">{formattedDate}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-sm text-primary-foreground/90">
            <CloudSun className="h-4 w-4" />
            <span>{weather.condition}</span>
          </div>
          <div className="text-2xl font-bold">{weather.temperature}</div>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="bg-primary-foreground/20 px-3 py-2 rounded-lg">
          <span className="text-sm font-medium">{currentSeason.name}</span>
          <div className="text-xs text-primary-foreground/80">{currentSeason.status}</div>
        </div>
        <div className="flex items-center gap-1 text-sm text-primary-foreground/90">
          <Droplets className="h-4 w-4" />
          <span>{weather.humidity}</span>
        </div>
      </div>
    </Card>
  );
};

const getCurrentSeason = () => {
  const month = new Date().getMonth() + 1; // 1-12
  
  if (month >= 3 && month <= 5) {
    return { name: "First Rainy Season", status: "Planting Time" };
  } else if (month >= 6 && month <= 8) {
    return { name: "Dry Season", status: "Harvest & Prepare" };
  } else if (month >= 9 && month <= 11) {
    return { name: "Second Rainy Season", status: "Secondary Crops" };
  } else {
    return { name: "Dry Season", status: "Planning Time" };
  }
};

export default DateHeader;