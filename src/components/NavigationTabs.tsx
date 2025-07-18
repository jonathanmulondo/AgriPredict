import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Home, User } from "lucide-react";

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const NavigationTabs = ({ activeTab, onTabChange }: NavigationTabsProps) => {
  return (
    <div className="sticky bottom-0 bg-background/95 backdrop-blur-sm border-t border-border p-4">
      <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-14 bg-muted">
          <TabsTrigger 
            value="home" 
            className="flex flex-col gap-1 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <Home className="h-5 w-5" />
            <span className="text-xs font-medium">Home</span>
          </TabsTrigger>
          <TabsTrigger 
            value="profile" 
            className="flex flex-col gap-1 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          >
            <User className="h-5 w-5" />
            <span className="text-xs font-medium">Profile</span>
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
};

export default NavigationTabs;