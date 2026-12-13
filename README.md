# Zam Zam Auto Consult website (Next.js)

Used Eicher & Tata truck dealer site for https://www.zamzam-autoconsult.online

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where to edit
- `lib/data.ts` – trucks, model pages, town pages, FAQs (will move to a database later)
- `lib/site.ts` – phone numbers, address, hours, WhatsApp number, domain
- `app/` – pages (`page.tsx` = home, `[slug]` = truck model + town pages)
- `components/` – header, footer, contact form, sliders, truck catalog
- `public/assets/` – images
- `app/sitemap.ts`, `app/robots.ts` – generated for Google automatically
