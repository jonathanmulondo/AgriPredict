import { useState, useEffect } from "react";
import DateHeader from "@/components/DateHeader";
import CropPredictionCard from "@/components/CropPredictionCard";
import SMSPreview from "@/components/SMSPreview";
import TrendingCropsCard from "@/components/TrendingCropsCard";
import CropGestationCard from "@/components/CropGestationCard";
import DemandPredictionsCard from "@/components/DemandPredictionsCard";
import { weeklyPredictions, monthlyPredictions, trendingCrops, cropGestationPeriods, demandPredictions } from "@/data/cropPredictions";
import { saveAs } from "file-saver";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import NavigationTabs from "@/components/NavigationTabs";

const SECTIONS = [
  { key: "week", label: "thisWeeksCrops", icon: "🌱" },
  { key: "month", label: "thisMonthsCrops", icon: "📅" },
  { key: "demand", label: "futureDemand", icon: "🔮" },
  { key: "trending", label: "Trending Crops", icon: "📈" },
  { key: "gestation", label: "Gestation Periods", icon: "⏳" },
  { key: "sms", label: "smsAdvice", icon: "📲" },
];

const REGIONS = ["Central", "Eastern", "Northern", "Western", "Karamoja"];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "lg", label: "Luganda" },
  { code: "sw", label: "Swahili" },
];

// Add a utility to detect mobile (for hiding the frame on mobile)
const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 600;

// Simple SVGs for status bar icons
const SignalBars = () => (
  <svg width="24" height="12" viewBox="0 0 24 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="8" width="3" height="4" rx="1" fill="#222" />
    <rect x="5" y="6" width="3" height="6" rx="1" fill="#222" />
    <rect x="10" y="4" width="3" height="8" rx="1" fill="#222" />
    <rect x="15" y="2" width="3" height="10" rx="1" fill="#222" />
    <rect x="20" y="0" width="3" height="12" rx="1" fill="#222" />
  </svg>
);
const WifiIcon = () => (
  <svg width="22" height="12" viewBox="0 0 22 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 10.5c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5Z" fill="#222"/>
    <path d="M6.5 7.5c2.5-2 6.5-2 9 0" stroke="#222" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M3 5c4-3.5 12-3.5 16 0" stroke="#222" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);
const BatteryIcon = () => (
  <svg width="28" height="12" viewBox="0 0 28 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="2" width="22" height="8" rx="2" fill="#fff" stroke="#222" strokeWidth="1.5"/>
    <rect x="24" y="4" width="2" height="4" rx="1" fill="#222" />
    <rect x="3" y="4" width="16" height="4" rx="1" fill="#222" />
  </svg>
);

const Index = () => {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string>(REGIONS[0]);
  const [selectedLanguage, setSelectedLanguage] = useState<string>(LANGUAGES[0].code);
  const [activeTab, setActiveTab] = useState<string>('home');
  const { t } = useTranslation();

  useEffect(() => {
    i18n.changeLanguage(selectedLanguage);
  }, [selectedLanguage]);

  function handleDownloadAdvice() {
    let text = `${t('downloadAdvice')}\n${t('region')}: ${selectedRegion}\n\n`;
    text += '--- ' + t('thisWeeksCrops') + ' ---\n';
    weeklyPredictions.forEach(p => {
      text += `${p.emoji} ${p.crop}: ${p.action} (${p.confidence}%)\n`;
      if (p.marketPrice) text += `  ${t('price')}: ${p.marketPrice}\n`;
      if (p.profitPotential) text += `  ${t('profit')}: ${p.profitPotential}\n`;
      if (p.weatherFactors) text += `  ${t('weather')}: ${p.weatherFactors}\n`;
      if (p.demandForecast) text += `  ${t('demand')}: ${p.demandForecast}\n`;
      if (p.yieldPerHectare) text += `  ${t('yield')}: ${p.yieldPerHectare}\n`;
      text += '\n';
    });
    text += '--- ' + t('thisMonthsCrops') + ' ---\n';
    monthlyPredictions.forEach(p => {
      text += `${p.emoji} ${p.crop}: ${p.action} (${p.confidence}%)\n`;
      if (p.marketPrice) text += `  ${t('price')}: ${p.marketPrice}\n`;
      if (p.profitPotential) text += `  ${t('profit')}: ${p.profitPotential}\n`;
      if (p.weatherFactors) text += `  ${t('weather')}: ${p.weatherFactors}\n`;
      if (p.demandForecast) text += `  ${t('demand')}: ${p.demandForecast}\n`;
      if (p.yieldPerHectare) text += `  ${t('yield')}: ${p.yieldPerHectare}\n`;
      text += '\n';
    });
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `crop-advice-${selectedRegion}.txt`);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      {/* Phone frame for desktop preview (hide on mobile) */}
      <div className="relative flex flex-col items-center justify-center min-h-screen w-full">
        <div
          className="mx-auto my-8 phone-frame"
          style={{
            width: 390,
            height: 860,
            maxWidth: '100vw',
            maxHeight: '100vh',
            overflow: 'hidden',
            position: 'relative',
            display: isMobile() ? 'none' : 'flex',
            flexDirection: 'column',
            background: '#fff',
            borderRadius: '2.5rem',
            border: '4px solid #222',
            boxShadow: '0 8px 40px 0 rgba(0,0,0,0.35)',
          }}
        >
          {/* Status bar (above notch) */}
          <div className="absolute left-0 top-0 w-full flex items-center justify-between px-5 pt-2 z-30" style={{height: 24}}>
            <span className="text-xs font-semibold text-black/80 select-none">2:43</span>
            <div className="flex items-center gap-2">
              <SignalBars />
              <WifiIcon />
              <BatteryIcon />
            </div>
          </div>
          {/* Realistic notch and speaker */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 z-20 flex flex-col items-center" style={{marginTop: 6}}>
            <div className="w-28 h-5 bg-black/80 rounded-b-2xl flex items-center justify-center">
              <div className="w-12 h-1.5 bg-gray-900 rounded-full mt-2" />
            </div>
            <div className="w-6 h-1 bg-gray-700 rounded-full mt-1" />
          </div>
          {/* Side bezels (optional, for realism) */}
          <div className="absolute left-0 top-0 h-full w-1 bg-black/20 rounded-l-2xl z-10" />
          <div className="absolute right-0 top-0 h-full w-1 bg-black/20 rounded-r-2xl z-10" />
          <div className="flex-1 flex flex-col" style={{height: '100%', overflow: 'auto'}}>
            <div className="w-full h-full flex flex-col">
              <div className="flex-1 flex flex-col">
                {/* App content starts here */}
                <div className="max-w-md mx-auto flex-1 w-full" style={{marginTop: 32}}>
                  {activeTab === 'home' && (
                    <>
                      {/* Header with date and weather */}
                      <div className="p-4 pb-2">
                        <DateHeader />
                      </div>
                      {/* Region and language selector */}
                      <div className="px-4 mb-4 flex gap-2 items-end">
                        <div className="flex-1">
                          <label htmlFor="region-select" className="block text-sm font-medium text-foreground mb-1">{t('region')}:</label>
                          <select
                            id="region-select"
                            value={selectedRegion}
                            onChange={e => setSelectedRegion(e.target.value)}
                            className="w-full p-2 rounded border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          >
                            {REGIONS.map(region => (
                              <option key={region} value={region}>{region}</option>
                            ))}
                          </select>
                        </div>
                        <div className="w-40">
                          <label htmlFor="language-select" className="block text-sm font-medium text-foreground mb-1">{t('language')}:</label>
                          <select
                            id="language-select"
                            value={selectedLanguage}
                            onChange={e => setSelectedLanguage(e.target.value)}
                            className="w-full p-2 rounded border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          >
                            {LANGUAGES.map(lang => (
                              <option key={lang.code} value={lang.code}>{lang.label}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      {/* Download advice button */}
                      <div className="px-4 mb-4">
                        <button
                          onClick={handleDownloadAdvice}
                          className="w-full py-3 bg-primary text-white rounded-lg text-lg font-bold shadow hover:bg-primary/90 transition-all"
                        >
                          ⬇️ {t('downloadAdvice')}
                        </button>
                      </div>
                      {/* Icon grid or section content */}
                      <div className="px-4 pb-20">
                        {!selectedSection && (
                          <div className="grid grid-cols-2 gap-6 mt-8">
                            {SECTIONS.map((section) => (
                              <button
                                key={section.key}
                                className="flex flex-col items-center justify-center p-6 bg-card rounded-xl shadow-md text-2xl font-bold text-foreground hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary transition-all min-h-[120px]"
                                onClick={() => setSelectedSection(section.key)}
                                aria-label={t(section.label)}
                              >
                                <span className="text-4xl mb-2">{section.icon}</span>
                                <span className="text-base text-center font-semibold">{t(section.label)}</span>
                              </button>
                            ))}
                          </div>
                        )}
                        {selectedSection && (
                          <div className="mt-6">
                            <button
                              className="mb-4 px-4 py-2 bg-secondary rounded-lg text-foreground font-medium shadow hover:bg-secondary/80"
                              onClick={() => setSelectedSection(null)}
                            >
                              ← Back
                            </button>
                            <div className="mb-4 text-sm text-muted-foreground">{t('region')}: <span className="font-semibold text-foreground">{selectedRegion}</span></div>
                            <div className="mb-4 text-sm text-muted-foreground">{t('language')}: <span className="font-semibold text-foreground">{LANGUAGES.find(l => l.code === selectedLanguage)?.label}</span></div>
                            {selectedSection === "week" && (
                              <div>
                                <h2 className="text-xl font-bold mb-2">{t('thisWeeksCrops')}</h2>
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
                            )}
                            {selectedSection === "month" && (
                              <div>
                                <h2 className="text-xl font-bold mb-2">{t('thisMonthsCrops')}</h2>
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
                            )}
                            {selectedSection === "demand" && (
                              <DemandPredictionsCard demandPredictions={demandPredictions} />
                            )}
                            {selectedSection === "trending" && (
                              <TrendingCropsCard trendingCrops={trendingCrops} />
                            )}
                            {selectedSection === "gestation" && (
                              <CropGestationCard gestationPeriods={cropGestationPeriods} />
                            )}
                            {selectedSection === "sms" && (
                              <div>
                                <h2 className="text-xl font-bold mb-2">{t('smsAdvice')}</h2>
                                <SMSPreview predictions={[...weeklyPredictions, ...monthlyPredictions]} isOnline={true} />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </>
                  )}
                  {activeTab === 'profile' && (
                    <div className="px-4 py-8">
                      <div className="bg-white rounded-xl shadow p-6">
                        <h2 className="text-xl font-bold mb-4 text-center">Profile</h2>
                        <div className="space-y-4">
                          <div className="flex justify-between">
                            <span className="font-medium text-muted-foreground">Name:</span>
                            <span className="text-foreground">Robert Kasangati</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-muted-foreground">Phone:</span>
                            <span className="text-foreground">+256 701 234567</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium text-muted-foreground">Email:</span>
                            <span className="text-foreground">robert.kasangati@email.com</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
