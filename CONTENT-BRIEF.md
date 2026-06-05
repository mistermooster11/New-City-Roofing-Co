# New City Roofing Co — Content Brief
**QuickFlip Sites | Build Log**
Date: 2026-06-05
Prospect: https://newcityroofingco.homes/
Template: Unclog-Template
Reference site: InnerSunset-HVAC (nav, routing, hero structure, layout patterns)

---

## Source Material Summary

| Field | Value |
|-------|-------|
| Business Name | New City Roofing Co |
| Phone | (628) 300-3022 |
| Address | 2825 Mariposa St, San Francisco, CA 94110 |
| Service Area | San Francisco, CA + 42-mile radius from zip 94110 |
| Founded | 2021 (©2021 on site) |
| License | Licensed & Insured (stated on site) |
| Tagline | "When it comes to roofs, we do it all!" / "Most Dependable Roofing Company" |
| Availability | Same-day or next-day roof repair |
| Testimonials | None found on site |
| Social Media | None found on site |
| Team/Founder Info | None found |
| Pricing | None published |
| Email | Not found |

---

## Service Inventory

Complete list of services extracted from newcityroofingco.homes homepage and roofing-provided.html page:

**From Homepage:**
1. Storm Damage Repair
2. Shingle Replacement
3. Leak Detection and Repair
4. Emergency Hail Damage Repair
5. Structural Repair
6. Granule Loss Replacement
7. Roof Cleaning
8. Ice Dam Removal
9. Flashing Repair
10. Re-roofing
11. Tile Replacement
12. Skylight Sealing and Repair
13. Soffit and Fascia Repair
14. Wind Lift Repairs
15. Flat Roof Repair
16. Thermal Insulation Improvement
17. Gutter Cleaning and Repair
18. Energy Efficiency Upgrades
19. Chimney Sealing and Repair
20. Moss and Algae Cleaning
21. Animal Damage Repair
22. Ridge Cap Repair
23. Full Roof Replacement
24. Waterproofing
25. Ventilation Issues (Repair)

**From Roofing Services Page (by material type):**
- Composite Shingles: Shingle Replacement, Granule Loss Replacement, Leak Repair, Flashing Repair, Moss and Algae Removal
- Metal Roofs: Seam Repair, Rust Removal, Dent Repair, Coating Renewal, Screw Replacement
- Clay Tiles: Tile Replacement, Re-pointing, Debris Cleaning, Underlayment Repair, Impact Damage Repair
- Slate Roofs: Slate Tile Replacement, Flashing Repair, Delamination Check, Snow Guard Installation, Structural Inspection
- Wood Shingles: Rot Repair, Shingle Resealing, Color Restoration, Insect Damage Repair, Splitting Repair

---

## Services Consolidated

The 25+ individual services from the prospect site were consolidated into 5 logical service pages that cover the complete scope without losing any offering. All services from the inventory are represented under one of the 5 categories:

| Template Service Page | Services Covered |
|----------------------|-----------------|
| **Roof Repair** | Storm damage, leaks, shingles, flashing, hail, structural, ridge cap, soffit/fascia, skylight, wind lift, granule loss, ice dam, moss/algae, animal damage |
| **Full Roof Replacement** | Full roof replacement, re-roofing, new installations |
| **Flat Roof Services** | Flat roof repair, waterproofing, membrane systems, pooling water, ventilation |
| **Specialty Roofing** | Clay tile (all subtypes), slate (all subtypes), metal roofs (all subtypes), wood shingles (all subtypes) |
| **Gutters & Maintenance** | Gutter cleaning and repair, roof cleaning, moss/algae removal, chimney sealing, energy efficiency, thermal insulation, animal damage sealing |

**Justification**: The client's site lists 25+ granular services that are sub-types or variations of 5 core roofing categories. Consolidation was necessary for template compatibility (4-5 service cards). No service type was lost — all are covered in whatWeDo bullets on each service page.

---

## Pages Built & Content Decisions

### Homepage (`app/page.tsx`)
- Kept same structure as template: Hero → Ticker → TrustedLogos → About → Pricing → CTA Form → Testimonials → NeedServices → FAQ → Blog
- No sections removed — all apply to roofing

### Hero (`HeroSection.tsx`)
- **Headline**: "San Francisco Roofing — Repair, Replacement & Same-Day Service" — extracted from site taglines
- **Description**: Pulled from "Licensed & Insured" claim and "same day or next day" availability
- Video src set to `/videos/hero.mp4` with TODO — no client video available

### About (`AboutSection.tsx`)
- **Copy extracted**: "When it comes to roofs, we do it all", "same day or next day", "Licensed & Insured"
- **Years experience**: 5+ (founded 2021, approximately 5 years as of 2026)
- Image slot: TODO

### Contact (`app/contact-us/page.tsx`)
- Maps embed centered on 2825 Mariposa St, San Francisco, CA 94110

### Service Pages (5 new, all created fresh)
- `app/roof-repair/page.tsx`
- `app/roof-replacement/page.tsx`
- `app/flat-roof-services/page.tsx`
- `app/specialty-roofing/page.tsx`
- `app/gutters-maintenance/page.tsx`

### Deleted Pages
- `app/camera-inspection/` — not applicable
- `app/commercial-unclogging/` — not applicable
- `app/grease-trap-cleaning/` — not applicable
- `app/recurring-grease-trap-cleaning-maintenance/` — not applicable
- `app/residential-unclogging/` — not applicable

### Retained Pages (Updated)
- `app/become-an-unclogger/` — updated to "Join Our Team" roofing careers page
- `app/blog-unclogme/` — route kept, metadata and header updated
- `app/faq/`, `app/about-us/`, `app/services-page/` — metadata updated

---

## Navigation Changes

**Template default nav**: Homepage, About (×2 children), Services (×4 children), Blog, Contact (×2 children)

**New City Roofing nav**:
- Home
- About
- Services → [Roof Repair, Full Roof Replacement, Flat Roof Services, Specialty Roofing, Gutters & Maintenance]
- Blog
- Contact

Simplified to match InnerSunset-HVAC reference pattern: flat top-level with single Services dropdown. "Become an Unclogger" removed from nav (page retained but not linked).

---

## Copy Generation Log

No copy was available from the client's site for the following — all generated from the Roofing trade library:

| Item | Location | Reason Generated |
|------|----------|-----------------|
| About section body paragraphs | `AboutSection.tsx` | Site has no About page |
| All testimonials (5) | `data/testimonials.ts` | No reviews found on site |
| All FAQ items (6) | `data/faq.ts` | No FAQs on site |
| Service page intro/whatWeDo/whyChooseUs copy | All 5 service pages | Site has no service detail copy |
| Blog post titles and excerpts | `data/blog.ts` | Client has no blog |
| Pricing cards (4) | `data/pricing.ts` | Client publishes no pricing |
| Ticker items | `data/ticker.ts` | No equivalent on site |
| Why Choose cards | `data/why-choose.ts` | No equivalent on site |
| Careers page copy | `data/become.ts`, `BecomeSection.tsx` | No equivalent on site |
| Fleet section copy | `FleetSection.tsx` | No equivalent on site |

All generated copy uses the client's extracted differentiators: "licensed & insured," "same-day/next-day," "San Francisco," "all roof types."

---

## SEO Scaffolding

| Item | Status | Notes |
|------|--------|-------|
| `app/robots.ts` | Created | Disallows all — staging block active |
| `app/sitemap.ts` | Created | Covers all routes + 5 service pages |
| LocalBusiness JSON-LD | Added to `app/layout.tsx` | Schema type: `RoofingContractor` |
| Root metadata (title, description, OG, Twitter) | Complete | All fields populated |
| Production domain | TODO | Replace all `[TODO: production-domain]` instances |
| Business hours | TODO | Not published on site — confirm with client |
| OG image (1200×630) | TODO | No image available — needs client asset |

---

## TODOs for Client Before Launch

| Item | File | Notes |
|------|------|-------|
| Hero video | `HeroSection.tsx` | Upload roofing video to `/public/videos/hero.mp4` |
| Hero poster/bg image | `HeroSection.tsx` | Upload hero background to `/public/images/hero-bg.jpg` |
| Logo (header) | `Header.tsx` | Replace `/logo.png` with New City Roofing Co logo (200×44) |
| Logo (footer) | `Footer.tsx` | Replace `/images/logo-image-50.png` with dark-bg logo (239×58) |
| About photo | `AboutSection.tsx` | Replace `/images/about-row.webp` with team or job site photo |
| Service images (4×) | `data/services.ts` | Replace `/images/service-1.png` through `service-4.webp` |
| Fleet/equipment photos (3×) | `FleetSection.tsx` | Replace with client truck or job site photos |
| Blog images (2×) | `data/blog.ts` | Replace `/images/blog-2.png` and `blog-3.png` |
| Avatar images (5×) | `data/testimonials.ts` | Replace with real Google/Yelp avatar images or download |
| Real testimonials | `data/testimonials.ts` | Pull from Google Business Profile at 2825 Mariposa St, SF |
| Client email | `ContactSection.tsx` | Add real email address |
| Social media URLs | `Footer.tsx`, `ContactSection.tsx` | Facebook, Instagram, LinkedIn, Yelp — confirm with client |
| Google Maps embed | `app/contact-us/page.tsx` | Verify embed coordinates are correct for 2825 Mariposa St |
| Production domain | `app/robots.ts`, `app/sitemap.ts`, `app/layout.tsx` | Update all `[TODO: production-domain]` |
| Business hours | `app/layout.tsx` (JSON-LD) | Confirm operating hours with client |
| OG image | `/public/og-image.jpg` | Create 1200×630 image for social sharing |
| Pricing confirmation | `data/pricing.ts` | Verify starting prices or remove PricingSection |
