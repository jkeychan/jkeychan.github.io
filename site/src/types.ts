export type EventData = {
  startDate: string; // ISO 8601 date
  endDate?: string; // ISO 8601 date
  locationName: string;
  locationAddress: string;
  organizerName: string;
  organizerUrl?: string;
};

/** Headings of public/llms.txt, in the order they appear. */
export const LLMS_SECTIONS = [
  "Books",
  "Featured articles and blog posts",
  "Conference talks and presentations",
  "Podcasts and video",
  "Press and interviews",
  "Reviews and citations of *Crafting the Infosec Playbook*",
  "Case studies",
] as const;

export type LlmsEntry = {
  section: (typeof LLMS_SECTIONS)[number];
  /** Overrides the card title in llms.txt. */
  title?: string;
  /** One-line description shown after the link in llms.txt. */
  summary?: string;
};

export type Link = {
  title: string;
  /** The original URL; also the key for the local archive copy. */
  linkHref: string;
  /** Wayback snapshot to send visitors to when the original is gone. */
  waybackUrl?: string;
  /** Listed in llms.txt when set. */
  llms?: LlmsEntry;
};

export type Publication = Link & {
  imageSrc: string;
  description: string;
  imageFit?: "cover" | "contain";
  thumbnailUrl?: string;
  uploadDate?: string;
  videoId?: string;
  videoPlatform?: "youtube" | "vimeo";
  publisher?: { name: string; url: string };
  isbn?: string;
  eventData?: EventData;
};

export type ProjectCardProps = Pick<
  Publication,
  "imageSrc" | "title" | "description" | "linkHref" | "waybackUrl" | "imageFit"
>;
