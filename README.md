# Hania Hossam Portfolio + Admin CMS

Full-stack groovy claymorphism portfolio and admin CMS for Hania Hossam, a content strategist and creative content creator based in Alexandria, Egypt.

## Tech Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4 with custom claymorphism CSS tokens
- Framer Motion
- Prisma 7
- Supabase PostgreSQL via Prisma
- Supabase Storage for persistent CMS uploads
- Zod, React Hook Form
- HTTP-only JWT admin session cookies



## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env`.

| Variable              | Required | Description                                      |
|-----------------------|----------|--------------------------------------------------|
| `DATABASE_URL`        | Optional locally, required in production | Supabase transaction-pooler URL used by the app |
| `DIRECT_URL`          | Required for schema changes | Supabase session-pooler URL used by Prisma CLI |
| `SUPABASE_URL`        | Required for production uploads | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Required for production uploads | Server-only key used to create signed upload URLs |
| `SUPABASE_STORAGE_BUCKET` | Optional | Public storage bucket. Default: `portfolio` |
| `ADMIN_EMAIL`         | Optional | Admin login email. Default: `admin@haniahossam.local` |
| `ADMIN_PASSWORD`      | Optional | Admin login password. Default: `ChangeMe123!` |
| `AUTH_SECRET`         | Required for prod | Long random string for JWT signing |
| `NEXT_PUBLIC_SITE_URL`| Optional | Public site URL. Default: `http://localhost:3000` |
| `CONTACT_TO_EMAIL`    | Optional | Notification email for contact form leads |
| `SMTP_HOST`           | Optional | SMTP host for email notifications |
| `SMTP_PORT`           | Optional | SMTP port |
| `SMTP_USER`           | Optional | SMTP username |
| `SMTP_PASS`           | Optional | SMTP password |

Only `NEXT_PUBLIC_*` variables are exposed to the browser. Keep all others server-only.

## Fallback Mode (No DATABASE_URL)

When `DATABASE_URL` is missing or empty:

- Public pages render fallback content from `src/lib/fallback-data.ts`
- Images render from `public/images/`
- Contact leads use an in-memory dev store (resets on server restart)
- Admin fallback login works locally with `ADMIN_EMAIL` / `ADMIN_PASSWORD` env values (or defaults)
- App does not crash

## Database Setup (Supabase PostgreSQL)

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Copy the transaction-pooler URL to `DATABASE_URL` and the session-pooler URL to `DIRECT_URL`.
3. Add both values to `.env`.
4. Run:

```bash
npm run db:push
npm run db:seed
```

The seed creates the admin user, site settings, projects, clients, reels, and image paths. Passwords are bcrypt-hashed. The seed is idempotent — safe to re-run.

```bash
npm run db:studio
```

Opens Prisma Studio at `http://localhost:5555` for direct database inspection.

## Vercel Deployment

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add environment variables in the Vercel dashboard:

| Variable              | Value                             |
|-----------------------|-----------------------------------|
| `DATABASE_URL`        | Supabase transaction-pooler URL   |
| `DIRECT_URL`          | Supabase session-pooler URL       |
| `SUPABASE_URL`        | Supabase project URL              |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase server-only secret key |
| `SUPABASE_STORAGE_BUCKET` | `portfolio`                    |
| `ADMIN_EMAIL`         | Your production admin email       |
| `ADMIN_PASSWORD`      | A strong production password      |
| `AUTH_SECRET`         | A long random secret string       |
| `NEXT_PUBLIC_SITE_URL`| https://haniahossam.vercel.app    |
| `CONTACT_TO_EMAIL`    | haniahossam2000@gmail.com         |

4. Deploy. Vercel runs `npm install` (which triggers `postinstall: prisma generate`) and then `next build` automatically.
5. After first deploy, run the seed once against production:

```bash
DATABASE_URL=<your-supabase-url> npm run db:seed
```

Run it from a local terminal with the production database variables. Create the public `portfolio` storage bucket before using CMS uploads.

**Deployment warning:** Production requires `DATABASE_URL` and `AUTH_SECRET`; development can still use fallback content and local credentials without a database.

## Public Routes

All public routes are indexed and included in the sitemap:

| Route | Description |
|-------|-------------|
| `/` | Homepage |
| `/about` | About Hania, experience, education, contact form |
| `/work` | Portfolio index grouped by category |
| `/work/beauty-basket` | Beauty Basket project |
| `/work/noor-eyewear` | Noor Eyewear project |
| `/work/city-centre` | City Centre Reels project |
| `/work/elavie` | Elavie project |
| `/work/talala` | Talala strategy project |
| `/work/karrasi-karrasi` | Karrasi Karrasi project |
| `/work/true-mamas-2025-strategy` | True Mama 2025 strategy |
| `/work/cfc-live-stories-coverage` | CFC Live Stories |
| `/work/cfcm-valentines-campaign` | CFCM Valentine's Campaign |
| `/work/ski-egypt-phone-coverage` | Ski Egypt Coverage |
| `/work/jw-marriott-al-jazzi-development` | JW Marriott Moodboard |
| `/services` | Services overview |
| `/reels` | Reels and short-form content |
| `/moodboards` | Moodboards and visual direction |
| `/clients` | Client logo wall |

Admin routes (`/admin/*`) are protected and noindex.

## Admin CMS Routes

| Route | Description |
|-------|-------------|
| `/admin/login` | Login page |
| `/admin` | Dashboard with stats |
| `/admin/projects` | Create / edit / delete projects |
| `/admin/clients` | Create / edit / delete clients + logo paths |
| `/admin/reels` | Create / edit / delete reels |
| `/admin/leads` | View, update status, delete contact leads |
| `/admin/settings` | Edit hero text, SEO text, social links, image paths |

## Asset Strategy

### Image Folder Structure

```txt
public/images/
  1.png ... 38.png          # original source boards (do not delete)
  profile/                  # extracted Hania profile photos from image 38
  projects/                 # extracted project preview crops
  logos/                    # extracted client logo crops from image 7
  moodboards/               # extracted moodboard preview crops
  reels/                    # future clean reel visual assets
  stickers/                 # future raster sticker assets
  mockups/                  # future mockup exports
  source/                   # source board reference notes
  extracted/                # miscellaneous reusable extracts
```

### Profile Photos (from image 38)

Image 38 contains three Hania Hossam photos. They are cropped into:

- `public/images/profile/hania-pose-1.png` — left pose
- `public/images/profile/hania-pose-2.png` — center pose
- `public/images/profile/hania-pose-3.png` — right pose

These are wired into the `AnimatedHaniaPhotos` component via `src/lib/portfolio-assets.ts`. The component appears in:
- Homepage hero
- Homepage final CTA
- About page header

### Client Logos (from image 7)

Image 7 is the client source board. The visible brand marks were cropped into `public/images/logos/*.png`. The UI renders one visual per client — either the logo image or a text tile — never both.

Current logo files:

```txt
public/images/logos/
  aiaz.png           beauty-basket.png   bright-skies.png
  city-centre.png    clary.png           cocopalm.png
  elavie.png         eva-cosmetics.png   farah-bahi.png
  faye.png           green-plaza.png     jw-marriott.png
  karassi-karassi.png  lakanto.png       madinet-masr.png
  natco.png          noor-eyewear.png    parkville.png
  pringles.png       sports-society.png  starville.png
  strongville.png    toshiba.png         true-mama.png
```

To replace a logo: drop a new PNG into `public/images/logos/` with the same filename, or update `logoUrl` via the CMS at `/admin/clients`.

### Project Preview Crops

```txt
public/images/projects/
  beauty-basket-preview.png
  noor-eyewear-preview.png
  city-centre-reels.png
  elavie-feed.png
  talala-case-study.png
  karrasi-case-study.png
  true-mama-strategy.png
  cfc-live-stories.png
  cfcm-valentines-campaign.png
  ski-egypt-phone-coverage.png
```

### Moodboard Crops

```txt
public/images/moodboards/
  jw-marriott-moodboard.png
```

## Numbered Source Board Mapping (1–38)

| # | Content |
|---|---------|
| 1 | Cover / Hania Hossam Portfolio |
| 2 | Hello / Intro |
| 3 | Creator Stats |
| 4 | Best Known For |
| 5 | How I Show Up |
| 6 | Here's How Everything Unfolded |
| 7 | Clients I've Worked With (logo source board) |
| 8 | The Good Stuff |
| 9 | Content Creation intro |
| 10 | Content creation visual / project image |
| 11 | Beauty Basket / BB's Men's Campaign / Content Calendar |
| 12 | Beauty Basket visual continuation |
| 13 | Content + coverage visual |
| 14 | Project visual continuation |
| 15 | Top Performing Reels / City Centre |
| 16 | Reels/project visual continuation |
| 17 | Elavie whole Instagram feed / AI image generation |
| 18 | Strategies in Action intro |
| 19 | Strategy visual continuation |
| 20 | Talala case study |
| 21 | Talala visual continuation |
| 22 | Karrasi Karrasi case study |
| 23 | Karrasi visual continuation |
| 24 | True Mama's 2025 Strategy |
| 25 | Sample of My Reels Creation intro |
| 26 | Reels sample source board |
| 27 | Reels sample source board |
| 28 | Reels sample source board |
| 29 | Side Quests intro |
| 30 | CFC Live Stories Coverage |
| 31 | CFCM Valentine's Campaign |
| 32 | Ski Egypt Phone Coverage |
| 33 | Moodboards intro |
| 34 | Moodboards / styling moodboards / on-set assistance |
| 35 | My Strength Points intro |
| 36 | Strength Points details |
| 37 | More Coming Soon |
| 38 | Hania profile photos (cropped into 3 profile images) |

## How Images Are Used

- Numbered source boards are **not** pasted directly as website sections.
- Image 38 → cropped into three profile photos (`AnimatedHaniaPhotos`).
- Image 7 → cropped into 24 client logo PNGs.
- Images 10–24, 30–32, 34 → extracted project/moodboard preview crops.
- Full source boards appear only as small reference cards in work detail galleries.
- Image 38 is not used on work/project pages.

## CMS Image Fields

To update image paths via the CMS, use public-relative paths such as `/images/projects/beauty-basket-preview.png`.

**Projects** support: `imageUrl`, `galleryImages`, `altText`, `mockupType`

**Clients** support: `logoUrl`, `websiteUrl`

**Reels** support: `thumbnailUrl`, `videoUrl`

**Settings** support: `profileImageUrl`, `heroImageUrl`, `ogImageUrl`, contact/social links, hero and SEO text

## SEO

Included out of the box:

- Unique page metadata (title + description) on every public route
- Open Graph and Twitter card tags
- JSON-LD Person, WebSite, and CreativeWork structured data
- `robots.txt` — allows all, disallows `/admin`
- `sitemap.xml` — includes all public routes, excludes admin
- `manifest.webmanifest`
- Favicon (`/favicon.svg`)
- Admin routes are noindex

Set `NEXT_PUBLIC_SITE_URL` to the production URL before deploying.

## Verification

```bash
npm run lint
npx prisma validate
npm run build
```

If `DATABASE_URL` is set:

```bash
npm run db:push
npm run db:seed
```
