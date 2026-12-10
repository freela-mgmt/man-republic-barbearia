# PremiumCoding Barber reference engineering

Homepage inspected live at desktop 1440×900 DPR1 and mobile 390×844 DPR2. Evidence includes full DOM, computed styles, source markup, responsive screenshots, scroll recordings and timed hero states. Read the complete node tree in layout-tree.json from body to leaves; each node has parent, children, box, direct text, attributes, CSS and pseudo content.

## Layout, top to bottom and left to right

Desktop content uses 1180px centered inside 1440px (130px gutters). A 37px utility strip precedes a transparent dark 90px navigation overlay. The hero is a 600px cover-image stage with caption group left, portrait subject right; following slide swaps the composition. The gallery/prices row has two 572px columns with 36px gap, eight approximately124px squares in a four-by-two gallery, and six 48px price rows. Seven 140px weekday circles are distributed evenly across the content width with generous vertical space. Services/story repeat the two-column split: large accordion headings left, prose and 2:1 image pair right. A full-width coupon, four bordered testimonials in a two-by-two grid, a roughly470px full-bleed photo banner, a dark five-logo carousel strip, four equal profile cards and a four-column footer follow. See blueprint for the complete section order and per-node measured boxes for exact geometry.

Mobile stacks both split layouts, turns gallery into two columns, wraps circle badges, stacks testimonial/profile/footer cards, and reduces the image-stage dimensions. The source navigation overlaps captions on narrow screens; the reproduction documents a minimal readability correction. Parent and leaf geometries remain retained rather than inferred from a single screenshot.

## Media and motion

Hero is raster photos animated by Revolution Slider, not video/GIF. Inline source confirms12000ms delay,700ms slideleft and1300–1500ms captions delayed1500–1800ms with Back.easeOut. Four backgrounds, alternating caption compositions, swipe and arrows are retained. Gallery uses prettyPhoto; service expansion uses jQuery UI/theme binding. jquery.parallax and bxSlider are present and their visual responsibilities are documented, with unknown velocities/intervals explicit. Native accessible implementations reproduce the observed result without copying obsolete WordPress runtime. Media slot records supply original/rendered sizes, DPR2 targets, crop and mobile/reduced behavior. No fictional source prices, promotions, staff, affiliations or testimonials transfer to the new business.
