

## HFM Ibiza — Modern Homepage Rebuild

### Design System
- **Deep dark theme**: Near-black background (#0a0a0f) with subtle purple/blue undertones
- **Glassmorphism**: Semi-transparent containers with `backdrop-blur`, soft white borders (rgba), and subtle glow effects
- **Rounded corners**: `rounded-2xl` on all cards, buttons, and media; `rounded-xl` on smaller elements
- **Accent colors**: Gold/amber (#d4a843) for highlights (matching the original brand), white for primary text
- **Typography**: Bold uppercase headings, clean sans-serif body text
- **Background**: Full-screen dark gradient with subtle animated particles or light-leak effects to evoke a club atmosphere

### Homepage Sections

1. **Navigation Bar** — Glassmorphic sticky header with HFM Ibiza logo (linked from original site), hamburger menu on mobile, nav links: Home, Artists, Media, Schedule, About Us, Contact

2. **Hero Section** — Full-viewport hero with a dark concert crowd background image, centered "HFM IBIZA" title, tagline "The New Sound of House Music", "Relaunch in May" announcement, and a CTA to follow on Instagram

3. **Featured Artists Preview** — A row of 3-4 glassmorphic artist cards (fetched from database) with rounded images, artist names, and short bios. "View All Artists" button for future page

4. **About Teaser** — A brief "Who We Are" section with the station's story excerpt in a glassmorphic container

5. **Footer** — Dark footer with nav links, social media icons, copyright "HFM IBIZA 2025", and Privacy Policy link

### Persistent Radio Player
- Fixed bottom bar (glassmorphic) with play/pause button, volume slider, track info ("HFM Radio — HFM Ibiza Radio"), and the HFM logo
- Connects to the real HFM Ibiza radio stream URL
- Persists across page navigation

### Database (Lovable Cloud)
- **artists** table: id, name, image_url, bio, sort_order, created_at
- Seed with sample artists (Above & Beyond, Afrojack, etc.) from the original site
- Homepage queries the artists table to display the featured section

### Pages & Routing
- `/` — Homepage (built now)
- All other pages (Artists, Media, Schedule, About, Contact) as placeholder routes for future expansion

