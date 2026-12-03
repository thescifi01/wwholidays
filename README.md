# WanderWorld Holidays

An original static travel website by Divya Dubey. Open [the live site](https://wwholidays.vercel.app/).

## Run locally

1. Download the GitHub ZIP and extract it.
2. Open `index.html` in your browser. The HTML, styles, photos, and JavaScript run directly. Google Fonts, Maps, email and social sharing use external services.
3. To test over HTTP, run `python -m http.server 8000` in the extracted directory and open `http://localhost:8000`. No build or installation is required.

## Replace a photograph

Put the new file in `images/`. At the top of `js/main.js`, locate its entry in `IMAGES`. Change `src`, describe the photograph in `alt`, and set its intrinsic `width` and `height`. You can also use a full Unsplash image URL as the source. Use a width of 1600 for hero images, 800 for cards, and 400 for portraits or thumbnails. The first slide uses the generated Thai longtail-boat image. A failed image displays a blue fallback with its description.

## Source batches

| Batch | Complete source files |
| --- | --- |
| Shared | [style.css](css/style.css), [animations.css](css/animations.css), [main.js](js/main.js) |
| 1 | [index.html](index.html), [home.js](js/home.js), [destinations.html](destinations.html), [destinations.js](js/destinations.js), [packages.html](packages.html), [packages.js](js/packages.js) |
| 2 | [visa.html](visa.html), [visa.js](js/visa.js), [flights-hotels.html](flights-hotels.html), [offers.html](offers.html), [offers.js](js/offers.js) |
| 3 | [insurance.html](insurance.html), [currency.html](currency.html), [currency.js](js/currency.js), [blog.html](blog.html), [blog.js](js/blog.js) |
| 4 | [about.html](about.html), [contact.html](contact.html), [contact.js](js/contact.js) |

The previous forex.html address redirects to currency.html.

## Publishing and content

Vercel can serve the root directory as a static project. There is no framework, package manifest, install command, or build command.

Package prices, flights, insurance tiers, offers, ratings, testimonials, and studio figures are illustrative. Exchange rates are fixed examples in `js/currency.js`. Visa panels link to official immigration guidance. Check entry rules for your passport and date before booking.

The booking form validates a brief and opens WhatsApp or an email draft with the visitor's selected recipient. Newsletter sign-up prepares an email request. Only visa checklist selections are persisted in localStorage. The contact page provides a regional map because the studio has no published office address, direct phone, or business email. The footer icons share the page. Airline and hotel names are travel references.
