import type { Publication } from "@/types";

export const SITE_URL = "https://www.jeff-bollinger.com";

const PERSON = { "@type": "Person", name: "Jeff Bollinger", url: SITE_URL };

/** Determine the Schema.org type for a publication entry. */
function getSchemaType(
  publication: Publication,
): "Article" | "Event" | "Book" | "VideoObject" {
  const { isbn, eventData, videoId } = publication;

  if (isbn) {
    return "Book";
  }

  // Only use Event when structured event data is present to satisfy required fields.
  if (eventData) {
    return "Event";
  }

  if (videoId) {
    return "VideoObject";
  }

  return "Article";
}

/** Build the embed URL for a video publication. */
function getVideoEmbedUrl(publication: Publication): string | null {
  const { videoId, videoPlatform } = publication;
  if (!videoId) return null;
  if (videoPlatform === "vimeo") {
    return `https://player.vimeo.com/video/${videoId}`;
  }
  return `https://www.youtube.com/embed/${videoId}`;
}

/** JSON-LD node (without @context) describing a single publication. */
function publicationSchema(card: Publication): Record<string, unknown> {
  const schemaType = getSchemaType(card);
  const node: Record<string, unknown> = {
    "@type": schemaType,
    name: card.title,
    description: card.description || card.title,
    url: card.waybackUrl ?? card.linkHref,
    image: `${SITE_URL}${card.imageSrc}`,
    author: PERSON,
  };
  const publisher = card.publisher && {
    "@type": "Organization",
    name: card.publisher.name,
    url: card.publisher.url,
  };

  if (schemaType === "Event" && card.eventData) {
    node.eventAttendanceMode = "https://schema.org/OfflineEventAttendanceMode";
    node.eventStatus = "https://schema.org/EventScheduled";
    node.performer = PERSON;
    node.startDate = card.eventData.startDate;
    if (card.eventData.endDate) {
      node.endDate = card.eventData.endDate;
    }
    node.location = {
      "@type": "Place",
      name: card.eventData.locationName,
      address: {
        "@type": "PostalAddress",
        addressLocality: card.eventData.locationAddress,
      },
    };
    node.organizer = {
      "@type": "Organization",
      name: card.eventData.organizerName,
      ...(card.eventData.organizerUrl && {
        url: card.eventData.organizerUrl,
      }),
    };
  } else if (schemaType === "VideoObject") {
    const embedUrl = getVideoEmbedUrl(card);
    if (embedUrl) node.embedUrl = embedUrl;
    node.contentUrl = card.linkHref;
    if (card.thumbnailUrl) node.thumbnailUrl = card.thumbnailUrl;
    if (card.uploadDate) node.uploadDate = card.uploadDate;
    if (publisher) {
      node.publisher = publisher;
      node.creator = publisher;
      // Jeff is the interviewee/subject, not the video's author
      node.author = publisher;
      node.about = PERSON;
    }
  } else if (publisher) {
    node.publisher = publisher;
    if (card.isbn) node.isbn = card.isbn;
  }

  return node;
}

/** Generate JSON-LD structured data for an array of publications. */
export function generateSchemas(cards: Publication[]) {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: cards.length,
    itemListElement: cards.map((card, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: publicationSchema(card),
    })),
  };

  const schemas = cards.map((card) => ({
    "@context": "https://schema.org",
    ...publicationSchema(card),
  }));

  return { itemList, schemas };
}

/** BreadcrumbList starting at Home; each crumb is [name, path]. */
export function breadcrumbSchema(...crumbs: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...crumbs].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}
