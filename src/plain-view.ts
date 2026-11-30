import type { Content, InventoryItem, Photo, PointOfInterest, Zone } from "./content";
import { photoPaths } from "./photos.ts";

export const PLAIN_VIEW_PLACEHOLDER = "<!-- plain-view-content -->";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function optionalParagraph(className: string, text: string | undefined): string {
  return text ? `<p class="${className}">${escapeHtml(text)}</p>` : "";
}

function renderPhoto(photo: Photo): string {
  const image = `<img src="../${escapeHtml(photoPaths(photo).full)}" alt="${escapeHtml(photo.alt)}" loading="lazy" />`;
  if (!photo.caption) return image;
  return `<figure>${image}<figcaption>${escapeHtml(photo.caption)}</figcaption></figure>`;
}

function renderPointOfInterest(poi: PointOfInterest): string {
  const headingId = `poi-${poi.id}`;
  const photos = (poi.photos ?? []).map(renderPhoto).join("");
  const links = (poi.links ?? [])
    .map(
      (link) =>
        `<li><a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a></li>`,
    )
    .join("");

  return `<article class="poi" aria-labelledby="${headingId}">
<header><h3 id="${headingId}">${escapeHtml(poi.title)}</h3>${optionalParagraph("poi-subtitle", poi.subtitle)}${optionalParagraph("poi-dates", poi.dates)}</header>
${optionalParagraph("poi-body", poi.body)}
${photos ? `<div class="poi-photos">${photos}</div>` : ""}
${links ? `<ul class="poi-links">${links}</ul>` : ""}
</article>`;
}

function renderZone(zone: Zone): string {
  const headingId = `zone-${zone.id}`;
  return `<section class="zone" id="${zone.id}" aria-labelledby="${headingId}">
<h2 id="${headingId}">${escapeHtml(zone.title)}</h2>
${zone.pointsOfInterest.map(renderPointOfInterest).join("\n")}
</section>`;
}

function renderInventory(items: InventoryItem[]): string {
  const listItems = items
    .map((item) => `<li><strong>${escapeHtml(item.name)}</strong> – ${escapeHtml(item.description)}</li>`)
    .join("");
  return `<section class="inventory" id="inventory" aria-labelledby="inventory-heading">
<h2 id="inventory-heading">Inventory</h2>
<ul class="inventory-items">${listItems}</ul>
</section>`;
}

export function renderPlainView(content: Content): string {
  return [...content.zones.map(renderZone), renderInventory(content.inventory)].join("\n");
}
