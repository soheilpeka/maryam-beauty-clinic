# Maryam C Beauté marketing launch

## Search Console and local search

- Verify the `maryamcbeaute.ca` Domain property in Google Search Console using the TXT record supplied by Google and the domain's DNS panel. Alternatively, the HTTPS URL-prefix property supports the `GOOGLE_SITE_VERIFICATION` environment variable containing the HTML-tag token.
- Submit `https://maryamcbeaute.ca/sitemap.xml`, inspect both home pages and the service landing pages, and request indexing for the important URLs. Search Console will report indexing and search performance after verification.
- Claim or obtain owner access to the existing Google Maps listing. Use the existing business rather than creating a duplicate.
- Confirm the listing name Maryam C Beauté, address 621 Av. Stravinski, Brossard, QC J4X 1Y7, telephone (450) 466-3120, website https://maryamcbeaute.ca/ and current opening hours. Use the services and current salon photos that are already approved on the site.

**Business description (EN):** Maryam C Beauté is a beauty salon in Brossard offering haircuts, hair colour, styling, aesthetic skin care, facials and other beauty services. Explore the services and request an appointment through our website.

**Description (FR):** Maryam C Beauté est un salon de beauté à Brossard qui propose des coupes, de la coloration, de la coiffure, des soins esthétiques et des soins du visage. Découvrez nos services et demandez un rendez-vous sur notre site web.

## Analytics and advertising measurement

- The salon's GA4 web stream (`G-41KX3ECBFR`) is configured for the production HTTPS domain. `NEXT_PUBLIC_GOOGLE_ANALYTICS_ID` can override the default if the property changes or an isolated test stream is needed. Leave this variable empty on normal previews.
- Disable enhanced measurement in the GA4 web stream (the site sends its own sanitized page views and successful form events). Disable collection of Google signals and ads personalization. Avoid adding automated form, checkout or sensitive URL tracking.
- Verify consent acceptance and refusal, page views, `booking_request` and `contact_request` in GA4 DebugView/Realtime with controlled test data. These events represent successful requests, not approved appointments or completed payment. Mark them as key events and link the existing Google Ads account to import conversions where supported. Verify attribution before spending money.
- Marketing measurement is optional and its bilingual consent control is visible on the production HTTPS site or when an explicit Measurement ID is configured. No customer name, email, phone, message or booking reference is passed as an event parameter.

## Google Search campaign draft

Use the salon's approved Canadian advertising account. Keep the campaign paused until the owner sets a budget and billing is configured. A provisional starter budget for discussion is CAD 15/day for Search (CAD 450 for a 30-day test); no actual spend is authorized by this draft.

- Location: Brossard and nearby South Shore communities, presence in the target location.
- Languages: French and English. Create separate language-specific ads and landing pages.
- Initial match types: phrase and exact; review search terms before expanding.
- Goal: successful appointment requests. Monitor cost per request and reviewed bookings separately.
- Exclude unrelated searches such as jobs, training, courses, wholesale, machines for sale, free, emploi, formation, cours, grossiste, machine à vendre and gratuit.

| Ad group | English keywords | French keywords | Landing pages |
| --- | --- | --- | --- |
| Brand and salon | maryam c beaute, beauty salon brossard | maryam c beauté, salon de beauté brossard | `/en`, `/fr` |
| Hair | hair salon brossard, haircut brossard, balayage brossard | salon de coiffure brossard, coupe de cheveux brossard, balayage brossard | `/en/service-page/haircuts`, `/fr/service-page/haircuts` |
| Facials | facial brossard, facial salon brossard | soin du visage brossard, salon esthétique brossard | `/en/service-page/deep-cleansing-facials`, `/fr/service-page/deep-cleansing-facials` |

English responsive search ad headlines:

- Beauty Salon in Brossard
- Maryam C Beauté
- Hair & Skin Care
- Request an Appointment
- Discover Our Services

English descriptions:

- Explore hair, beauty and facial services at our Brossard salon.
- Visit Maryam C Beauté and request an appointment online at your preferred time.

French responsive search ad headlines:

- Salon de beauté à Brossard
- Maryam C Beauté
- Coiffure et soins esthétiques
- Demander un rendez-vous
- Découvrez nos services

French descriptions:

- Découvrez nos services de coiffure, de beauté et de soins du visage à Brossard.
- Visitez Maryam C Beauté et demandez votre rendez-vous en ligne.

## Instagram and Facebook campaign draft

Use a traffic campaign with the salon's existing Instagram/Facebook account, local audience around Brossard, approved salon imagery and a website CTA. Keep it paused until its separate budget is approved. Use broad local adult targeting and general salon services.

**EN Primary text:** Discover Maryam C Beauté in Brossard. Explore our salon's hair, beauty and facial services and request an appointment online.

**FR Texte principal:** Découvrez Maryam C Beauté à Brossard. Explorez nos services de coiffure, de beauté et de soins du visage, puis demandez un rendez-vous en ligne.

**EN headline:** Discover Maryam C Beauté

**FR titre:** Découvrez Maryam C Beauté

**Destination:** `https://maryamcbeaute.ca/en?utm_source=meta&utm_medium=paid_social&utm_campaign=brossard_meta` and `https://maryamcbeaute.ca/fr?utm_source=meta&utm_medium=paid_social&utm_campaign=brossard_meta`. Use an existing approved salon photo or the approved salon promo video. Campaign analytics are measured on the site after optional consent.
