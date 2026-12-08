# Go Georgia — Tours & Transport (promo)

Static landing page for bus tours, crossover trips, bus rental, car with driver and transfers across Georgia.

- **Domain**: [promo.gogeorgia.vip](https://promo.gogeorgia.vip) (main platform: [gogeorgia.vip](https://gogeorgia.vip))
- **Stack**: plain HTML / CSS / JS, no build step
- **Languages**: English, Russian, Georgian (`?lang=en|ru|ka`)

## Edit content

Everything (texts in 3 languages, routes, services, photos, contacts, video, photo credits) is in `data/site.js`.

Photos live in `media/photos` as WebP in two widths (`name-640.webp`, `name-1200.webp`; hero uses 1100/1920).
Current photos come from Wikimedia Commons under CC BY / CC BY-SA — keep the matching entry in `credits` when you keep a photo.
To add your own photos, export them in the same two widths and reference them by name.

After changing CSS/JS bump the `?v=` numbers in `index.html` so browsers pick up the new files.

## Deploy

```bash
ssh root@SERVER "cd /var/www/gogeorgia && git pull"
```
