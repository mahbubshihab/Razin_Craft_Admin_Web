export interface SiteSettings {
  siteTitle: string;
  aboutText: string;
  contactEmail: string;
  privacyPolicy: string;
  termsConditions: string;
  bannerUrl?: string;
  bannerUrls?: string[];
  
  // Social Media Links & Active Toggles
  whatsappNumber: string;
  whatsappActive: boolean;
  
  discordLink: string;
  discordActive: boolean;
  
  youtubeChannelUrl: string;
  youtubeActive: boolean;
  
  facebookLink: string;
  facebookActive: boolean;
  
  tiktokLink: string;
  tiktokActive: boolean;
  
  instagramLink: string;
  instagramActive: boolean;
  
  twitterLink: string;
  twitterActive: boolean;
}
