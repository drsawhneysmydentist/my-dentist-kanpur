// src/data/blogs/loader.ts
// Dynamically loads a blog's full content by slug.
// To add a new blog:
//   1. Create src/data/blogs/<your-slug>.ts  (export slug + content)
//   2. Add it to the map below
//   3. Add its metadata to index.ts — done. It will appear on /blog
//      automatically, sorted newest-first.

const contentMap: Record<
  string,
  () => Promise<{ slug: string; content: string }>
> = {
  "dental-implant-vs-dental-bridge-kanpur": () =>
    import("./dental-implant-vs-dental-bridge-kanpur"),
  "oral-cancer-symptoms-early-signs-screening-kanpur": () =>
    import("./oral-cancer-symptoms-early-signs-screening-kanpur"),
  "hollywood-smile-makeover-india-cost-veneers-aligners-guide": () =>
    import("./hollywood-smile-makeover-india-cost-veneers-aligners-guide"),
  "best-dental-specialist-in-kanpur": () =>
    import("./best-dental-specialist-in-kanpur"),
  "dentist-for-diabetic-patients-kanpur-specialized-dental-care-kakadeo": () =>
    import("./dentist-for-diabetic-patients-kanpur-specialized-dental-care-kakadeo"),
  "dentist-for-pregnant-women-kanpur-safe-dental-care-kakadeo": () =>
    import("./dentist-for-pregnant-women-kanpur-safe-dental-care-kakadeo"),
  "how-to-choose-best-dentist-in-kanpur": () =>
    import("./how-to-choose-best-dentist-in-kanpur"),
  "electric-vs-manual-toothbrushes": () =>
    import("./electric-vs-manual-toothbrushes"),
  "early-cavity-detection-kanpur-dentist": () =>
    import("./early-cavity-detection-kanpur-dentist"),
  "clear-aligners-vs-traditional-braces-kanpur": () =>
    import("./clear-aligners-vs-traditional-braces-kanpur"),
  "orthodontic-check-up-camp-kanpur-school-invisalign-open-day": () =>
    import("./orthodontic-check-up-camp-kanpur-school-invisalign-open-day"),
  "sleep-apnea-jaw-dental-health": () =>
    import("./sleep-apnea-jaw-dental-health"),
  "best-foods-for-healthy-teeth": () =>
    import("./best-foods-for-healthy-teeth"),
  "wedding-smile-dental-treatment-kanpur": () =>
    import("./wedding-smile-dental-treatment-kanpur"),
  "digital-smile-design-kanpur": () =>
    import("./digital-smile-design-kanpur"),
  "cerec-crowns-kanpur-same-day-dental-crowns": () =>
    import("./cerec-crowns-kanpur-same-day-dental-crowns"),
  "laser-dentistry-kanpur-novolase-gold": () =>
    import("./laser-dentistry-kanpur-novolase-gold"),
  "best-dental-clinic-in-kanpur-choosing-right-specialist": () =>
    import("./best-dental-clinic-in-kanpur-choosing-right-specialist"),
  "best-dentist-in-kanpur": () => import("./best-dentist-in-kanpur"),
  "root-canal-treatment-kanpur": () =>
    import("./root-canal-treatment-kanpur"),
  "best-orthodontist-invisalign-provider-kanpur": () =>
    import("./best-orthodontist-invisalign-provider-kanpur"),
  "best-endodontist-implantologist-kanpur-dr-asheesh-sawhny": () =>
    import("./best-endodontist-implantologist-kanpur-dr-asheesh-sawhny"),
  "dental-implants-vs-dentures-kanpur": () =>
    import("./dental-implants-vs-dentures-kanpur"),
  "preventive-dental-care-oral-hygiene-kanpur": () =>
    import("./preventive-dental-care-oral-hygiene-kanpur"),
  "family-kids-dentistry-kanpur": () =>
    import("./family-kids-dentistry-kanpur"),
};

export async function loadBlogContent(slug: string): Promise<string | null> {
  const loader = contentMap[slug];
  if (!loader) return null;
  try {
    const mod = await loader();
    return mod.content;
  } catch (err) {
    // A dynamic import can fail after a new deploy if the browser still has
    // an older page in memory referencing since-replaced hashed chunk
    // filenames (e.g. clicking a blog card without refreshing after an
    // update). Without this, the URL changes but the page silently stays on
    // the previous view. Force a full reload of the target URL so the
    // browser fetches the current build instead of navigating client-side.
    if (typeof window !== "undefined") {
      window.location.href = `/blog/${slug}`;
      // Keep the caller pending — the reload below takes over.
      return new Promise<string | null>(() => {});
    }
    throw err;
  }
}

export { contentMap };
