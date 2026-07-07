# Phase 1 - Public Website Frontend Task Breakdown

## Project
Modern premium rebuild of `aradhanabachat.com` public website using **Next.js + Tailwind CSS**.

## Goal
Create a modern, responsive, premium-looking public website without copying old website code. Use the existing website only as a reference for business structure, pages, content, plans, legal documents, gallery, events, and contact information.

## Tech Stack

- Framework: Next.js
- Styling: Tailwind CSS
- Language: TypeScript
- UI: Custom reusable components
- Icons: Lucide React or similar
- Forms: React Hook Form + Zod validation
- API integration: Axios or native fetch
- Deployment-ready build

---

# 1. Project Setup

## 1.1 Create Next.js Project

### Task
Create a new Next.js project with TypeScript and Tailwind CSS.

### Expected Output
- Next.js app initialized
- Tailwind CSS configured
- TypeScript configured
- ESLint and Prettier configured
- Folder structure created

### Suggested Folder Structure

```txt
src/
  app/
    layout.tsx
    page.tsx
    about/
    plans/
    legal/
    gallery/
    videos/
    events/
    contact/
    login/
  components/
    common/
    layout/
    sections/
    cards/
    forms/
  constants/
  hooks/
  lib/
  services/
  types/
  utils/
  styles/
```

### Acceptance Criteria
- App runs using `npm run dev` or `pnpm dev`
- Tailwind classes work correctly
- Project has clean folder structure
- No unused default starter code remains

---

# 2. Branding and Theme Setup

## 2.1 Define Premium Theme

### Task
Create a premium finance/trust-based theme.

### Recommended Theme

```txt
Primary: Deep Navy / Dark Green
Accent: Gold
Background: White / Cream
Text: Dark Slate
Success: Green
Warning: Amber
Error: Red
```

### Deliverables
- Tailwind theme colors configured
- Font family configured
- Global typography style added
- Buttons, cards, section spacing standardized

### Acceptance Criteria
- Website looks consistent across pages
- Colors feel premium and trustworthy
- Mobile and desktop spacing is clean

---

# 3. Layout Components

## 3.1 Header / Navbar

### Task
Create a responsive header.

### Header Items
- Logo / Brand name
- Home
- About
- Plans
- Legal
- Gallery
- Videos
- Events
- Contact
- Member Login button
- Language selector: English, Hindi, Gujarati

### Mobile Behavior
- Hamburger menu
- Slide-down or drawer menu
- CTA button visible

### Acceptance Criteria
- Header is responsive
- Active route highlighted
- Mobile menu works properly
- Login button is clearly visible

---

## 3.2 Footer

### Task
Create a professional footer.

### Footer Sections
- Company short intro
- Quick links
- Plans links
- Contact information
- Address
- Phone numbers
- Email if available
- Social links if available
- Copyright text

### Acceptance Criteria
- Footer is responsive
- Contact info is easy to read
- Links are working

---

# 4. Homepage

## 4.1 Hero Section

### Task
Create a modern premium homepage hero.

### Content Ideas

```txt
Secure Savings. Trusted Growth.
Build financial confidence with structured saving plans designed for families and communities.
```

### CTA Buttons
- Explore Plans
- Calculate Maturity
- Contact Us

### Design Requirements
- Premium finance look
- Strong trust-focused heading
- Background gradient or abstract financial pattern
- Cards showing key stats or trust indicators

### Acceptance Criteria
- Hero looks modern and premium
- CTA buttons are visible above the fold
- Mobile layout is clean

---

## 4.2 Trust / Highlights Section

### Task
Show quick business highlights.

### Example Cards
- Trusted savings plans
- Member-focused service
- Secure documentation
- Transparent returns

### Acceptance Criteria
- Cards are responsive
- Icons are used consistently
- Section improves user trust

---

## 4.3 Plans Preview Section

### Task
Show plan cards on homepage.

### Plan Cards
- RD Plan
- Term Plan
- DT Plan
- SN Plan

### Each Card Should Show
- Plan name
- Short description
- Key benefits
- View Details button

### Acceptance Criteria
- Cards look premium
- User can navigate to plan detail pages

---

## 4.4 How It Works Section

### Task
Create process section.

### Suggested Steps
1. Choose a savings plan
2. Submit member details
3. Start regular savings
4. Track benefits and maturity

### Acceptance Criteria
- Easy for non-technical users to understand
- Mobile-friendly step layout

---

## 4.5 Mission, Vision, Goal Section

### Task
Create three clean cards for mission, vision, and goal.

### Acceptance Criteria
- Content is professional
- No placeholder text
- Cards have consistent design

---

## 4.6 Gallery / Events Preview

### Task
Show latest gallery images and events.

### Acceptance Criteria
- Data should come from backend API if available
- If API is not ready, use mock service file
- Layout should not break if no data exists

---

## 4.7 Contact CTA Section

### Task
Add a strong CTA before footer.

### Example CTA

```txt
Have questions about our savings plans?
Connect with our team today.
```

### Acceptance Criteria
- Contact button navigates to contact page
- CTA looks prominent

---

# 5. About Page

## 5.1 About Company Section

### Task
Create detailed about page.

### Sections
- Company introduction
- Why choose us
- Mission
- Vision
- Goal
- Trust indicators

### Acceptance Criteria
- No copied HTML/CSS from old website
- Content is clean and professional
- Page is mobile responsive

---

# 6. Plans Module

## 6.1 Plans Listing Page

### Task
Create `/plans` page.

### Features
- List all available plans
- Filter by plan type if needed
- View details CTA

### Acceptance Criteria
- Plans are displayed as premium cards
- Page works even if API returns empty list

---

## 6.2 RD Plan Detail Page

### Task
Create RD Plan detail page.

### Sections
- Plan overview
- Benefits
- Eligibility / notes
- Deposit and maturity table
- CTA to contact/apply

### Acceptance Criteria
- Tables are mobile responsive
- Data can be fetched from backend
- No hardcoded final business numbers unless backend is not ready

---

## 6.3 Term Plan Detail Page

### Task
Create Term Plan detail page.

### Sections
- Plan overview
- Benefits
- Premium/fund/surrender/family protection table
- CTA to contact/apply

### Acceptance Criteria
- Data table is readable on mobile
- User can contact from plan page

---

## 6.4 Other Plan Detail Pages

### Task
Create reusable plan detail template for DT Plan and SN Plan.

### Acceptance Criteria
- Same UI pattern reused
- Dynamic route support preferred: `/plans/[slug]`

---

# 7. Plan Calculator

## 7.1 Maturity Calculator UI

### Task
Create a plan calculator component.

### Inputs
- Plan type
- Monthly deposit amount
- Duration / tenure
- Optional interest rate if allowed

### Output
- Total deposit
- Estimated maturity amount
- Estimated benefit

### Acceptance Criteria
- Input validation exists
- Calculator is responsive
- Shows disclaimer: calculation is indicative only
- Formula should be confirmed by business/backend before production

---

# 8. Legal Documents Page

## 8.1 Legal Listing Page

### Task
Create legal documents page.

### Features
- List legal documents
- Document title
- Category
- Download/View button
- Uploaded/updated date if available

### Acceptance Criteria
- Documents load from backend API
- Empty state handled
- Download link works

---

# 9. Gallery Page

## 9.1 Image Gallery

### Task
Create gallery page.

### Features
- Grid layout
- Category filter if available
- Image modal/lightbox
- Pagination or load more

### Acceptance Criteria
- Images are optimized
- Responsive layout works
- Empty state available

---

# 10. Video Gallery Page

## 10.1 Video Listing

### Task
Create video gallery page.

### Supported Sources
- YouTube embed URL
- Uploaded video URL if backend supports it

### Acceptance Criteria
- Videos display in responsive cards
- Embedded videos work correctly
- Empty state available

---

# 11. Events and News Page

## 11.1 Events Listing

### Task
Create events/news listing page.

### Fields
- Title
- Date
- Description
- Image
- Detail button

### Acceptance Criteria
- Events fetched from backend
- Sorting by latest first
- Empty state handled

---

## 11.2 Event Detail Page

### Task
Create event detail page.

### Acceptance Criteria
- Detail page uses dynamic route
- Image and content render cleanly
- Back button exists

---

# 12. Contact Page

## 12.1 Contact Details Section

### Task
Create contact page.

### Sections
- Address
- Phone
- Email
- Office hours if available
- Google map embed

### Acceptance Criteria
- Contact information is clear
- Map works
- Mobile layout is good

---

## 12.2 Enquiry Form

### Task
Create enquiry form.

### Fields
- Full name
- Mobile number
- Email optional
- Subject
- Message

### Validation
- Name required
- Mobile required
- Message required
- Email format validation if entered

### Acceptance Criteria
- Form validates correctly
- Success and error messages shown
- API integration ready

---

# 13. Member Login Page

## 13.1 Login UI

### Task
Create Member Login page UI.

### Fields
- Member ID / Mobile / Email
- Password
- Remember me optional
- Forgot password link

### Acceptance Criteria
- Premium login UI
- Validation exists
- API integration placeholder or actual integration

---

# 14. API Integration Layer

## 14.1 Create API Service Files

### Task
Create frontend API service layer.

### Suggested Files

```txt
services/apiClient.ts
services/plans.service.ts
services/legal.service.ts
services/gallery.service.ts
services/events.service.ts
services/contact.service.ts
services/auth.service.ts
```

### Acceptance Criteria
- API base URL comes from environment variable
- Error handling is centralized
- Loading states are handled in UI

---

# 15. Multi-language Support

## 15.1 Prepare i18n Structure

### Task
Add language support for English, Hindi, and Gujarati.

### Suggested Approach
- Use `next-intl` or similar
- Start with static translations for common labels
- Backend content can later support multilingual fields

### Acceptance Criteria
- Language selector exists
- At least header/footer/common labels can change language
- Structure is ready for future translation expansion

---

# 16. SEO and Metadata

## 16.1 Page Metadata

### Task
Add SEO metadata for all pages.

### Include
- Title
- Description
- Open Graph image if available
- Canonical URL if required

### Acceptance Criteria
- Each page has proper metadata
- Homepage has strong SEO title and description

---

# 17. Performance and Accessibility

## 17.1 Optimization

### Task
Optimize frontend quality.

### Checklist
- Use Next.js image optimization
- Lazy load gallery/videos
- Use semantic HTML
- Add alt text for images
- Keyboard accessible navigation
- Proper button/link usage

### Acceptance Criteria
- Lighthouse score target: 85+
- Website works well on mobile
- No major accessibility issues

---

# 18. Final QA Checklist

## Functional QA

- Header navigation works
- Mobile menu works
- All pages load
- Plan detail pages work
- Calculator works
- Contact form validation works
- Legal download links work
- Gallery modal works
- Video embeds work
- Events listing/detail works
- Login UI works

## Responsive QA

Test on:
- Mobile 360px
- Mobile 390px
- Tablet 768px
- Laptop 1366px
- Desktop 1440px+

## Browser QA

Test on:
- Chrome
- Edge
- Safari if available
- Firefox

---

# 19. Claude Execution Prompt

Use this prompt in Claude:

```txt
You are a senior frontend engineer and UI/UX specialist.

Build Phase 1 of a modern premium public website rebuild for aradhanabachat.com using Next.js, TypeScript, and Tailwind CSS.

Important:
- Do not copy old website code.
- Use the old website only as reference for page structure and business content.
- Create a premium, responsive, mobile-first finance/trust-based design.
- Follow the tasks in this markdown file step by step.
- Break implementation into small commits/tasks.
- For every task, confirm files changed, components created, and how to test.
- Use reusable components and clean architecture.
- Prepare API service files even if backend is not ready.
- Use mock data only where backend is unavailable, and keep mock data isolated.
```

---

# 20. Definition of Done

Phase 1 is complete when:

- Public website is fully responsive
- Homepage and all public pages are implemented
- Plan pages and calculator exist
- Legal, gallery, video, events, contact, and login pages exist
- API service layer is ready
- UI looks modern and premium
- Code is clean and reusable
- Build passes without errors
- Website is deployment ready
