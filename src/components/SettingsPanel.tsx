import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Bell, MessageSquare, Wifi, MapPin, User, Phone } from "lucide-react";
import { useState } from "react";

const SettingsPanel = () => {
  const [notifications, setNotifications] = useState(true);
  const [smsBackup, setSmsBackup] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);

  return (
    <div className="space-y-4">
      <Card className="p-5 bg-gradient-card shadow-card">
        <h3 className="font-bold text-lg text-foreground mb-4 flex items-center gap-2">
          <User className="h-5 w-5 text-primary" />
          Farmer Profile
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Name:</span>
            <span className="text-foreground font-medium">John Mukasa</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Location:</span>
            <span className="text-foreground font-medium flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              Kampala, Uganda
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Phone:</span>
            <span className="text-foreground font-medium flex items-center gap-1">
              <Phone className="h-3 w-3" />
              +256 700 123 456
            </span>
          </div>
        </div>
      </Card>

      <Card className="p-5 bg-gradient-card shadow-card">
        <h3 className="font-bold text-lg text-foreground mb-4">Notification Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" />
              <div>
                <div className="font-medium">Daily Predictions</div>
                <div className="text-xs text-muted-foreground">Receive daily crop recommendations</div>
              </div>
            </div>
            <Switch checked={notifications} onCheckedChange={setNotifications} />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-primary" />
              <div>
                <div className="font-medium">SMS Backup</div>
                <div className="text-xs text-muted-foreground">SMS delivery when offline</div>
              </div>
            </div>
            <Switch checked={smsBackup} onCheckedChange={setSmsBackup} />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wifi className="h-4 w-4 text-primary" />
              <div>
                <div className="font-medium">Offline Mode</div>
                <div className="text-xs text-muted-foreground">Save data for offline use</div>
              </div>
            </div>
            <Switch checked={offlineMode} onCheckedChange={setOfflineMode} />
          </div>
        </div>
      </Card>

      <Card className="p-5 bg-gradient-card shadow-card">
        <h3 className="font-bold text-lg text-foreground mb-4">App Status</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Connection:</span>
            <Badge variant="outline" className="text-success">
              <Wifi className="h-3 w-3 mr-1" />
              Online
            </Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">SMS Service:</span>
            <Badge variant="outline" className="text-success">Active</Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Last Updated:</span>
            <span className="text-foreground text-sm">Just now</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">App Version:</span>
            <span className="text-foreground text-sm">v1.0.0</span>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-accent/10 border-accent">
        <div className="text-center">
          <h4 className="font-semibold text-accent mb-1">About AgriPredict</h4>
          <p className="text-xs text-muted-foreground">
            Empowering Ugandan farmers with AI-powered crop predictions and SMS support for better harvests.
          </p>
        </div>
      </Card>
    </div>
  );
};

export default SettingsPanel;