export type ServicePlatform = {
  id: string;
  name: string;
  icon: string;
  art?: string; // per-platform artwork (falls back to the Facebook one)
  description?: string; // overrides the template below
};

export const DEFAULT_PANEL_ART = "/images/services/panel-art.png";

const icon = (slug: string) => `/images/services/icons/${slug}.svg`;

// Figma lays these out as 6 tabs on row one and 7 on row two.
export const servicePlatforms: ServicePlatform[] = [
  { id: "facebook", name: "Facebook", icon: icon("facebook") },
  { id: "instagram", name: "Instagram", icon: icon("instagram") },
  { id: "youtube", name: "YouTube", icon: icon("youtube") },
  { id: "linkedin", name: "LinkedIn", icon: icon("linkedin") },
  { id: "x-twitter", name: "X (Twitter)", icon: icon("x-twitter") },
  { id: "tiktok", name: "TikTok", icon: icon("tiktok") },
  { id: "telegram", name: "Telegram", icon: icon("telegram") },
  { id: "spotify", name: "Spotify", icon: icon("spotify") },
  { id: "soundcloud", name: "Sound Cloud", icon: icon("soundcloud") },
  { id: "threads", name: "Threads", icon: icon("threads") },
  { id: "discord", name: "Discord", icon: icon("discord") },
  { id: "traffic", name: "Traffic", icon: icon("traffic") },
  { id: "shopee", name: "Shopee", icon: icon("shopee") },
];

export const FIRST_ROW_COUNT = 6;

// The Facebook copy from Figma, generalised. Only Facebook has a designed panel,
// so override `description` per platform when you have real copy.
export function getPlatformDescription(platform: ServicePlatform) {
  return (
    platform.description ??
    `Use our ${platform.name} SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on ${platform.name}. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.`
  );
}