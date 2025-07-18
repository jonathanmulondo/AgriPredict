import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sprout, MessageSquare, Settings } from "lucide-react";

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const NavigationTabs = ({ activeTab, onTabChange }: NavigationTabsProps) => {
  return (
    <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t border-border p-4">
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-14 bg-muted">
          <TabsTrigger 
            value="crops" 
            className="flex flex-col gap-1 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Sprout className="h-5 w-5" />
            <span className="text-xs font-medium">Crops</span>
          </TabsTrigger>
          <TabsTrigger 
            value="sms" 
            className="flex flex-col gap-1 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <MessageSquare className="h-5 w-5" />
            <span className="text-xs font-medium">SMS</span>
          </TabsTrigger>
          <TabsTrigger 
            value="settings" 
            className="flex flex-col gap-1 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Settings className="h-5 w-5" />
            <span className="text-xs font-medium">Settings</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
};

export default NavigationTabs;