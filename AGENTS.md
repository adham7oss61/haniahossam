# AGENTS.md

## Project

Hania Hossam full-stack groovy claymorphism portfolio + admin CMS.

Project path:

```txt
c:/Users/adham/Desktop/haniahossam
Main Rule

Do not rebuild from scratch.

Continue and improve the existing implementation.

The app already has:

Public portfolio pages
Admin CMS
Contact form
Prisma schema
Seed script
SEO files
Public image folders
README

Your job is to improve, polish, integrate assets, test, and make the project production-ready.

Do not delete working features.
Do not break fallback mode.
Do not make the design corporate or minimal.

Client Source of Truth
Client

Hania Hossam

Professional Title

Content Strategist | Creative Content & Visual Storytelling

Location

Alexandria, Egypt

Contact

Email:

haniahossam2000@gmail.com

Phone:

+201005518477

WhatsApp:

https://wa.me/201005518477

LinkedIn:

https://www.linkedin.com/in/hania-hossam-8900011a5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app

Instagram:

https://www.instagram.com/haniahossam16?igsh=MTd0dG8yYW52cndkZw%3D%3D&utm_source=qr

Instagram handle:

@haniahossam16

Remove any fake placeholders such as:

hello@haniahossam.com
fake Instagram links
fake LinkedIn links
fake phone numbers
lorem ipsum
“your name”
placeholder social links
CMS Login

Local/dev CMS credentials must work:

URL: http://localhost:3000/admin/login
Email: admin@haniahossam.local
Password: ChangeMe123!

If DATABASE_URL exists, seed the admin user from env values:

ADMIN_EMAIL=admin@haniahossam.local
ADMIN_PASSWORD=ChangeMe123!

If DATABASE_URL is missing, fallback login must still work locally.

Design Identity

The website must feel like Hania Hossam’s real portfolio transformed into an interactive groovy claymorphism website.

## Client Logo Display Rule

For each client, choose ONE visual approach only:

A) clean logo only  
OR  
B) styled claymorphism text-logo tile

Never show a wordmark logo and the brand name underneath at the same time.

If the logo image already contains readable brand text, render only the logo.

If no clean logo exists, render a styled text-logo clay tile.

Avoid duplicate brand labeling.





Keep the style:

Groovy
Gen Z
Playful
Colorful
Claymorphism-inspired
Hania-inspired
Portfolio-rich
Image-driven
Professional enough for agencies and brands

Do not make it:

Minimal
Corporate
Generic
Template-like
Plain black and white
Empty of personality
Visual DNA

Preserve:

Groovy wavy backgrounds
Cream, pink, orange, green, blue, yellow, and black palette
Cartoon stickers
Star shapes
Flower characters
Heart characters
Playful arrows
Irregular layouts
Big playful typography
Phone mockups
Laptop mockups
Client logo wall
Creator Stats
Best Known For
How I Show Up
The Good Stuff
Content Creation
Strategies in Action
Sample Reels
Side Quests
Moodboards
Strength Points
Claymorphism Upgrade

Use:

Puffy 3D cards
Soft rounded image frames
Clay shadows
Inner highlights
Squishy buttons
Floating stickers
Smooth animations
Rounded pill badges
Soft 3D phone/laptop frames
Hover lift/tilt
Responsive layout
Skills
Skill 1 — Visual Asset Mapper

Purpose:

Scan, organize, and map all local image assets.

Rules:

Real portfolio images are inside public/images/.
Images are numbered from 1 to 38.
Always scan public/images recursively before editing image usage.
Use exact discovered filenames and extensions.
Do not invent filenames.
Do not ignore numbered images.
Do not leave real assets unused unless duplicate or low quality.

Tasks:

List all files inside public/images.
Identify numbered images 1–38.
Detect file extensions: .png, .jpg, .jpeg, .webp, .svg.
Create or update a central asset map:
src/lib/portfolio-assets.ts

Use closest equivalent if project structure differs.

The asset map should export:

portfolioImages
projectImages
reelImages
clientLogos
sectionImages

Each asset should include:

{
  key: string;
  src: string;
  alt: string;
  title: string;
  section: string;
  usage: string;
  projectSlug?: string;
}

Example:

{
  key: "creatorStats",
  src: "/images/3.png",
  alt: "Hania Hossam creator stats portfolio page",
  title: "Creator Stats",
  section: "Creator Stats",
  usage: "Homepage creator stats card"
}
Skill 2 — Numbered Portfolio Image Mapping

Purpose:

Map images 1–38 to the correct portfolio sections.

Expected mapping:

1. Cover / Hania Hossam Portfolio
2. Hello / Intro
3. Creator Stats
4. Best Known For
5. How I Show Up
6. Here’s How Everything Unfolded
7. Clients I’ve Worked With
8. The Good Stuff
9. Content Creation intro
10. Content creation visual / project image
11. Beauty Basket / BB’s Men’s Campaign / Content Calendar
12. Beauty Basket visual continuation
13. Content + coverage visual
14. Project visual continuation
15. Top Performing Reels / City Centre / reels section
16. Reels/project visual continuation
17. Elavie whole Instagram feed / AI image generation
18. Strategies in Action intro
19. Strategy visual continuation
20. Talala case study
21. Talala visual continuation
22. Karrasi Karrasi case study
23. Karrasi visual continuation
24. True Mama’s 2025 Strategy
25. Sample of My Reels Creation intro
26. Reels sample
27. Reels sample
28. Reels sample
29. Side Quests intro
30. CFC Live Stories Coverage
31. CFCM Valentine’s Campaign
32. Ski Egypt Phone Coverage
33. Moodboards intro
34. Moodboards / styling moodboards / on-set assistance
35. My Strength Points intro
36. Strength Points details
37. More Coming Soon
38. Extra/reference/final visual if present

If the image content proves a different mapping, trust the real visual content and update the asset map.

Skill 3 — Portfolio Image Integration

Purpose:

Replace weak placeholders/mockups with real local portfolio images.

Use images across:

Homepage:

Hero collage: images 1, 2, 3, 8
Creator Stats: image 3
Best Known For: image 4
How I Show Up: image 5
Clients: image 7 plus logo tiles
The Good Stuff: image 8
Content Creation: images 9–17
Strategies in Action: images 18–24
Reels: images 25–28
Side Quests: images 29–32
Moodboards: images 33–34
Strength Points: images 35–36
Final CTA: image 37 or 38

About page:

Use images 2, 3, 5, 35, 36 as visual highlights.
Keep CV-based content.
Add real contact links.

Work detail pages:

Beauty Basket: images 10–12
Noor Eyewear: relevant content/coverage image if identifiable
City Centre: images 15–16
Elavie: image 17
Talala: images 20–21
Karrasi Karrasi: images 22–23
True Mama: image 24
CFC Live Stories: image 30
CFCM Valentine’s: image 31
Ski Egypt: image 32
Moodboards / JW Marriott: images 33–34
Strength Points: images 35–36

Rules:

Use real local paths.
Use next/image if this is Next.js.
Add alt text.
Use responsive sizing.
Do not stretch images.
Do not crop important text.
Do not make screenshots tiny.
Do not leave broken image paths.
Do not use random external URLs.
Skill 4 — Client Logo Handling

Purpose:

Handle client logos when individual logo files are not available.

Client logos may not exist separately.

Priority order:

Use local logo files if present in public/images/logos.
If logo files do not exist, use the clients screenshot/page, expected around image 7.
If clean extraction/cropping is practical, extract individual logos from the clients screenshot into:
public/images/logos/
Save extracted logos as PNG.
If extraction quality is poor, use polished claymorphism text-logo tiles.
Do not download random logos from the web unless explicitly instructed.
Do not hotlink logos.
No broken image boxes.
No empty logo cards.

Client list:

Cocopalm
Lakanto
NATCO
Farah Bahi
Madinet Masr
Faye
Elavie
Green Plaza
Pringles
JW Marriott
City Centre
Toshiba
Bright Skies
Eva Cosmetics
Aiaz
True Mama
Karassi Karassi
Parkville
StrongVille
StarVille
Clary
Sports Society
Beauty Basket
Noor Eyewear

Suggested logo filenames if extracted:

cocopalm.png
lakanto.png
natco.png
farah-bahi.png
madinet-masr.png
faye.png
elavie.png
green-plaza.png
pringles.png
jw-marriott.png
city-centre.png
toshiba.png
bright-skies.png
eva-cosmetics.png
aiaz.png
true-mama.png
karassi-karassi.png
parkville.png
strongville.png
starville.png
clary.png
sports-society.png
beauty-basket.png
noor-eyewear.png
Skill 5 — Image Display QA

Purpose:

Ensure all images render well.

Check:

Correct path
Correct extension
Alt text
Responsive sizing
No broken images
No stretching
No harsh cropping
No tiny unreadable screenshots
No layout shift
Good mobile stacking
Images load on desktop and mobile

Display style:

Claymorphism frames
Rounded corners
Soft shadows
Thick playful outlines where appropriate
Hover lift/tilt
Large readable screenshot cards
Phone-style frames for reels
Laptop/card frames for campaign strategy visuals
Skill 6 — Public Website QA

Purpose:

Verify the public website is complete and visually accurate.

Routes to test:

/
 /about
/work/beauty-basket
/work/noor-eyewear
/work/city-centre
/work/elavie
/work/talala
/work/karrasi-karrasi
/work/true-mamas-2025-strategy
/robots.txt
/sitemap.xml
/manifest.webmanifest

Homepage must include:

Hero with real portfolio visuals
Marquee
Creator Stats
Best Known For
How I Show Up
Clients I’ve Worked With
The Good Stuff
Content Creation
Strategies in Action
Sample of My Reels Creation
Side Quests
Moodboards
My Strength Points
Final CTA

About page must include:

About hero
Real Hania contact data
CV-based bio
About cards
Experience timeline
Education
Services
Courses
Contact form
Social links
Skill 7 — Work Detail Page QA

Purpose:

Ensure project pages are rich, visual, and mapped to real images.

Projects:

Beauty Basket
Noor Eyewear
City Centre
Elavie
Talala
Karrasi Karrasi
True Mama’s 2025 Strategy
CFC Live Stories Coverage
CFCM Valentine’s Campaign
Ski Egypt Phone Coverage
JW Marriott / Al Jazzi Development

Every work detail page should include:

Project title
Category
Description
Role/contribution
Labels/tags
Real mapped image
Optional gallery if multiple images exist
CTA back to work/contact
No broken slug
No broken image
Skill 8 — CV Content Integration

Purpose:

Ensure Hania’s CV-based content is used properly.

Bio:

Creative content strategist focused on visual storytelling, social media strategy, and presentation design. Passionate about trend-driven content and translating ideas into clear, engaging creative outputs.

Skills:

Brand messaging and content communication
Social media content strategy
Creative campaign ideation
Presentation design
Moodboarding and visual direction
Collaborative teamwork
Strong communication skills
Curiosity and continuous learning
Ownership and initiative
Adaptability in fast-paced environments
Content writing
Reels and short-form content
AI-assisted creative ideation

Passion Points:

Social media trends and digital culture
Fashion, styling, and visual aesthetics
Creative campaigns and brand storytelling
Emerging AI tools in creative work

Education:

Arab Academy for Science, Technology and Maritime Transport
College of Management and Technology
Major: Media Management
GPA: 3.92
Years: 2018–2022

Alexandria Language School
Years: 2004–2017

Experience:

Mid-Level Content Creator
TAC UNIVERSE, Egypt
July 2023 – Present

Content Writing
INSITE OOH, Cairo, Egypt
January 2022 – March 2026

Social Media Specialist
GOO Digital, Egypt
March 2023 – July 2023

Content Creator
Three Circles, Cairo, Egypt
Freelance Project
November 2022 – January 2023

Marketing Internship
Benefit Agency, Alexandria, Egypt
December 2022 – February 2024

Project Experience:

JW Marriott / Al Jazzi Development
June 2025
Developed a styling moodboard and assisted with on-set styling during the shoot.

Courses:

Client Success 101 — TAC UNIVERSE — February 2026
Art Direction for Ads — SYNC — November 2022
TV & Cinema Directing Workshop — MEDIATOPIA — December 2020
Skill 9 — Admin CMS QA

Purpose:

Ensure admin CMS is functional.

Admin routes:

/admin/login
/admin
/admin/projects
/admin/clients
/admin/reels
/admin/leads
/admin/settings

Admin must support:

Login
Logout
Protected routes
Dashboard stats
Create/edit/delete projects
Create/edit/delete clients
Create/edit/delete reels
View leads
Update lead status
Delete/archive leads
Edit site settings
Edit contact/social links
Edit hero text
Edit SEO text if implemented
Edit image paths

CMS edits must reflect on the public website when DATABASE_URL is connected.

Skill 10 — CMS Image Path Support

Purpose:

Make CMS capable of managing local image paths.

Project form should support:

imageUrl
galleryImages if supported or easy to add
mockupType
altText if supported

Client form should support:

logoUrl
websiteUrl

Reel form should support:

thumbnailUrl
videoUrl

Settings form should support:

profileImageUrl
heroImageUrl
ogImageUrl

Use local public paths like:

/images/1.png
/images/07-clients.png
/images/projects/beauty-basket.png
/images/logos/city-centre.png

Path-based image management is enough.
Do not implement complex uploads unless already present.

Skill 11 — Prisma CMS Persistence QA

Purpose:

Verify the database and fallback modes.

The app must support both modes.

Mode A — No DATABASE_URL

Expected:

Public pages render fallback data.
Images render from public folder.
Contact leads use in-memory fallback.
Admin fallback login works.
App does not crash.
Mode B — DATABASE_URL exists

Expected:

Prisma connects.
Seed script creates admin/content/settings.
Public pages render DB content.
Contact form saves leads to DB.
CMS edits persist.
Project/client/reel/settings CRUD works.

Check:

Prisma schema valid.
Seed idempotent.
Passwords hashed.
No plaintext password.
Prisma client safe for dev/hot reload.
Fallback works.

Required scripts:

{
  "db:push": "prisma db push",
  "db:seed": "prisma db seed",
  "db:studio": "prisma studio"
}
Skill 12 — Contact Form / Lead Capture QA

Purpose:

Verify contact form and lead handling.

Endpoint:

POST /api/contact

Required fields:

name
email
projectType
message

Optional fields:

company
budgetRange
timeline

Spam:

honeypot field if implemented

Expected:

Form validates required fields.
Email format is validated.
Lead saves to DB when DATABASE_URL exists.
Lead saves to fallback memory in local fallback mode.
UI shows loading state.
UI shows success message.
UI shows clean error message.
Lead appears in /admin/leads.
Admin can update lead status.
Admin can delete/archive lead.

Success message:

Thank you — your inquiry has been sent to Hania.
Skill 13 — Admin Auth Security QA

Purpose:

Verify admin protection.

Expected:

/admin/login works.
/admin and /admin/* are protected.
Unauthenticated users redirect to /admin/login.
Login works with local/dev credentials.
Logout works.
Session uses httpOnly cookie or secure session pattern.
Tokens are not exposed to client JavaScript.
Admin APIs reject unauthenticated requests.
/api/admin/me returns safe admin data only.
Password hash is never returned.
Admin pages are noindex.
Skill 14 — SEO Deployment Skill

Purpose:

Verify metadata, SEO files, and structured data.

SEO title:

Hania Hossam | Content Strategist & Creative Content Creator

SEO description:

Explore the portfolio of Hania Hossam, a content strategist and creative content creator based in Alexandria, Egypt, specializing in visual storytelling, social media strategy, campaign ideation, reels, moodboards, presentation design, and brand storytelling.

Required:

Metadata
Open Graph
Twitter cards
JSON-LD Person
JSON-LD WebSite
JSON-LD CreativeWork/Portfolio
robots.txt
sitemap.xml
manifest.webmanifest
favicon
/admin noindex
Sitemap excludes admin pages

Structured data must use:

Hania Hossam
Content Strategist | Creative Content & Visual Storytelling
haniahossam2000@gmail.com
+201005518477
Alexandria, Egypt
LinkedIn URL
Instagram URL
Skill 15 — Next.js Full-Stack QA

Purpose:

Verify app build, routes, APIs, and UI.

Run:

npm run lint
npx prisma validate
npm run build

If DATABASE_URL exists:

npm run db:push
npm run db:seed

Test APIs:

GET /api/projects
GET /api/clients
GET /api/reels
GET /api/settings
POST /api/contact
GET /api/admin/me while logged in

Check:

No TypeScript errors
No lint errors
No build errors
No broken imports
No broken image paths
No console errors
No horizontal overflow
Mobile menu works
Admin login works
Protected routes work
Contact form works
Lead appears in admin
Skill 16 — Responsive UI / Mobile QA

Purpose:

Make the site work beautifully on desktop, tablet, and mobile.

Check mobile:

No horizontal overflow
Headings fit screen
Cards stack correctly
Images are readable
Buttons fit screen
Mobile menu opens/closes
Reels slider is swipe-friendly
Contact form is usable
Admin pages are usable enough on mobile

Check desktop:

Hero looks rich and balanced
Portfolio images are large enough
Claymorphism depth is consistent
Cards have good spacing
Sections have clear rhythm
CTAs are visible
Footer is polished
Skill 17 — README / Documentation Skill

Purpose:

Keep README useful for handoff.

README must include:

Project overview
Local setup
Environment variables
Database setup
Neon PostgreSQL setup
Prisma push/seed commands
Admin CMS login credentials
How to add/replace portfolio images
Exact image folder structure
Numbered image mapping from 1 to 38
Client logo handling
How to update image paths in CMS
How to edit projects/clients/reels/settings
How to view leads
Deployment notes for Vercel
Notes about fallback mode when DATABASE_URL is missing

Include clearly:

CMS Login:
URL: http://localhost:3000/admin/login
Email: admin@haniahossam.local
Password: ChangeMe123!

Production warning:

Change ADMIN_EMAIL and ADMIN_PASSWORD before public deployment.
Skill 18 — Final Report Skill

Purpose:

Always return a clear final report.

Final report must include:

What was inspected
What was changed
Full numbered image mapping 1–38
Client logo handling: extracted logos or text-logo tiles
Where images are stored
Unused/missing images
Files changed
Commands run and results
Routes tested
API checks
Admin checks
Database status
UI/mobile status
SEO status
Remaining manual steps
CMS login credentials

Final report must include:

CMS Login Credentials:
URL: http://localhost:3000/admin/login
Email: admin@haniahossam.local
Password: ChangeMe123!
Environment Variables

.env.example should include:

DATABASE_URL=
ADMIN_EMAIL=admin@haniahossam.local
ADMIN_PASSWORD=ChangeMe123!
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CONTACT_TO_EMAIL=haniahossam2000@gmail.com
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

Do not expose server-only secrets to the client.
Only NEXT_PUBLIC_* variables should be public.

Image Format Rules

Portfolio screenshots/pages:

PNG or WebP

Reels screenshots:

PNG or WebP

Project screenshots:

PNG or WebP

Client logos:

SVG if available, otherwise PNG

Stickers/icons:

SVG if vector, otherwise PNG

For numbered portfolio pages, PNG is completely fine.

Quality Bar

Before final response, verify:

Real numbered images are used.
Client logo section is polished.
No broken images.
No broken routes.
No console errors.
No horizontal overflow.
Mobile menu works.
Contact form works.
Lead appears in admin.
Admin login works.
Logout works.
Protected redirect works.
Build succeeds.
README is updated.
CMS credentials are clearly reported.

Do the work.
Do not stop at planning.
Do not fake success.
Test everything.