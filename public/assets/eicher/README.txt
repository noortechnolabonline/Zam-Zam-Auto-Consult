HOW TO USE YOUR OWN PHOTOS (assets/eicher)

1. Copy your photo into this folder using the exact file name listed below (.jpg).
2. Open data.js and add the file name to MY_PHOTOS at the top, for example:
      const MY_PHOTOS = ["pro-2049.jpg", "cat-hd.jpg"];
   Any photo not in that list keeps showing the free placeholder.

HOME PAGE BANNER (top slider):
  Open index.html, find the HERO section and replace the two image links in each slide:
    - the "srcset" link = phone photo (tall, about 1080 x 1920)
    - the "src" link    = desktop photo (wide, about 1920 x 820)
  Example: srcset="assets/eicher/hero-1-mobile.jpg"  and  src="assets/eicher/hero-1.jpg"
  (For a video banner instead, put hero.mp4 in assets/videos)

CATEGORY PHOTOS:
  cat-small.jpg         - Small Trucks
  cat-lmd.jpg           - Light & Medium Duty
  cat-hd.jpg            - Heavy Duty Trucks
  cat-tipper.jpg        - Tippers
  cat-bus.jpg           - Buses

MODEL PHOTOS:
  pro-x.jpg               - Eicher Pro X
  pro-2049.jpg            - Eicher Pro 2049
  pro-2059xp.jpg          - Eicher Pro 2059XP
  pro-2109-cng.jpg        - Eicher Pro 2109 CNG
  pro-2110xp.jpg          - Eicher Pro 2110XP
  pro-2114xp.jpg          - Eicher Pro 2114XP
  pro-3015.jpg            - Eicher Pro 3015
  pro-3019.jpg            - Eicher Pro 3019
  pro-6028.jpg            - Eicher Pro 6028
  pro-6042.jpg            - Eicher Pro 6042
  pro-6048.jpg            - Eicher Pro 6048
  pro-6055.jpg            - Eicher Pro 6055 Tractor
  pro-8035xm.jpg          - Eicher Pro 8035XM
  pro-6028-tipper.jpg     - Eicher Pro 6028 Tipper
  skyline-pro.jpg         - Eicher Skyline Pro
  starline.jpg            - Eicher Starline
  skyline-intercity.jpg   - Eicher Skyline (Intercity)
