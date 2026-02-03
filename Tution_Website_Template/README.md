# Excellence Academy - Coaching Institute Website Template

A professional, fully responsive website template built for Indian coaching and tuition institutes. This template is designed to be sold as a ready-to-use solution for educational institutes.

## 🌟 Features

- **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- **Modern Design** - Clean, professional, and trust-building design
- **Static Website** - No backend, database, or complex setup required
- **Easy to Customize** - Well-commented code with clear instructions
- **SEO Optimized** - Proper meta tags and semantic HTML
- **Fast Loading** - Optimized performance with Next.js

## 📋 Sections Included

1. **Sticky Navbar** - Always accessible navigation
2. **Hero Section** - Eye-catching header with CTA buttons
3. **Courses Offered** - Showcase all available courses
4. **Results & Achievements** - Display success statistics and toppers
5. **Why Choose Us** - Highlight key features and benefits
6. **Testimonials** - Student reviews and success stories
7. **Fee Structure** - Transparent pricing with scholarship info
8. **Class Timings** - Multiple batch timings
9. **Location & Map** - Google Maps integration
10. **Contact Form** - Frontend form (connect to backend as needed)
11. **Footer** - Complete with social links and contact info

## 🚀 Quick Start

### Installation

1. **Download and Extract** the template files
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Development Server**:
   ```bash
   npm run dev
   ```
4. **Open Browser**: Visit `http://localhost:3000`

## ✏️ Customization Guide

### 1. Update Institute Information

**Layout & Metadata** (`/app/layout.tsx`):
- Update `title` and `description` for SEO
- Change meta keywords

**Navbar** (`/components/sections/navbar.tsx`):
- Line 35: Change "Excellence Academy" to your institute name
- Line 38: Update "Est. 2010" to your establishment year
- Modify navigation links in the `navLinks` array

### 2. Change Colors

**Global Styles** (`/app/globals.css`):
- Lines 8-35: Update CSS color variables
- Primary color: Main brand color (currently blue)
- Secondary color: Accent color (currently orange)

Example color changes:
```css
/* For a green theme */
--primary: oklch(0.50 0.18 145);  /* Green */
--secondary: oklch(0.65 0.16 40); /* Orange */
```

### 3. Update Content

Each section component has edit instructions at the top. Key files:

- **Hero** (`/components/sections/hero.tsx`): Update headline, subheadline, and background image
- **Courses** (`/components/sections/courses.tsx`): Add/remove courses in the `courses` array
- **Results** (`/components/sections/results.tsx`): Update statistics and topper information
- **Testimonials** (`/components/sections/testimonials.tsx`): Add real student reviews
- **Fee Structure** (`/components/sections/fee-structure.tsx`): Update pricing plans
- **Contact** (`/components/sections/contact.tsx`): Update address, phone, email

### 4. Replace Images

**Background Images**:
- Hero section uses Unsplash image - replace URL in `/components/sections/hero.tsx` (line 24)
- Or use local images: Place in `/public/images/` folder and reference as `/images/your-image.jpg`

### 5. Update Google Maps

**Contact Section** (`/components/sections/contact.tsx`, line 159):
1. Go to [Google Maps](https://www.google.com/maps)
2. Find your location
3. Click "Share" → "Embed a map"
4. Copy the iframe `src` URL
5. Replace the existing URL in the code

### 6. Update Contact Information

**Multiple files to update**:
- `/components/sections/hero.tsx` - Phone and WhatsApp links
- `/components/sections/contact.tsx` - Full contact details
- `/components/sections/footer.tsx` - Footer contact info

**Find & Replace** these placeholders:
- `+91 98765 43210` → Your phone number
- `info@excellenceacademy.com` → Your email
- `Shop No. 12-15...` → Your address

### 7. Social Media Links

**Footer** (`/components/sections/footer.tsx`, lines 34-37):
Replace placeholder URLs with your actual social media profiles.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Create Account** at [vercel.com](https://vercel.com)
2. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```
3. **Deploy**:
   ```bash
   vercel
   ```
4. Follow prompts to deploy

### Deploy to Netlify

1. **Create Account** at [netlify.com](https://netlify.com)
2. **Build Command**: `npm run build`
3. **Publish Directory**: `.next`
4. Deploy via drag-and-drop or Git integration

### Deploy to Any Static Host

1. **Build the project**:
   ```bash
   npm run build
   ```
2. **Export static files** (if needed):
   ```bash
   npm run export
   ```
3. Upload the `out` folder to your hosting provider

## 📱 Contact Form Setup

The contact form is currently **frontend-only** (placeholder). To make it functional:

### Option 1: Email Service (Recommended for beginners)

Use services like:
- [Formspree](https://formspree.io)
- [EmailJS](https://www.emailjs.com)
- [Web3Forms](https://web3forms.com)

Example with Formspree:
```tsx
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  {/* form fields */}
</form>
```

### Option 2: Backend API

Build a simple API endpoint:
- Next.js API Route (`/app/api/contact/route.ts`)
- Node.js/Express backend
- PHP backend

### Option 3: Google Forms

Embed Google Forms for easy form management without coding.

## 🛠️ Technical Details

**Built With**:
- **Next.js 16** - React framework
- **Tailwind CSS v4** - Styling
- **TypeScript** - Type safety
- **shadcn/ui** - UI components
- **Lucide Icons** - Icon library

**Browser Support**:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 File Structure

```
/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page combining all sections
│   └── globals.css         # Global styles & theme colors
├── components/
│   ├── sections/
│   │   ├── navbar.tsx      # Sticky navigation
│   │   ├── hero.tsx        # Hero section
│   │   ├── courses.tsx     # Courses listing
│   │   ├── results.tsx     # Results & achievements
│   │   ├── why-choose-us.tsx # Features section
│   │   ├── testimonials.tsx # Student reviews
│   │   ├── fee-structure.tsx # Pricing plans
│   │   ├── timings.tsx     # Class timings
│   │   ├── contact.tsx     # Contact form & info
│   │   └── footer.tsx      # Footer
│   └── ui/                 # Reusable UI components
└── public/                 # Static assets (images, icons)
```

## 💡 Tips for Buyers

1. **Start with Content**: Update text content before design changes
2. **Test Responsiveness**: Check on mobile devices during customization
3. **Optimize Images**: Compress images before uploading (use tinypng.com)
4. **SEO**: Update meta tags in `layout.tsx` for better search rankings
5. **Performance**: Keep images under 200KB for fast loading
6. **Backups**: Keep a copy of original files before making changes

## 🎨 Color Scheme

Current colors are designed for trust and professionalism:
- **Primary**: Deep Blue (represents trust, knowledge)
- **Secondary**: Warm Orange (represents energy, success)
- **Background**: Clean White/Light Gray
- **Text**: Dark Gray for readability

## 📄 License

This template is sold for commercial use. The buyer receives:
- ✅ Full source code
- ✅ Lifetime updates (if applicable)
- ✅ Commercial use rights
- ✅ Modify and resell to clients
- ❌ Cannot resell as template

## 🆘 Support

For technical support:
1. Check this README first
2. Review component documentation (top of each file)
3. Contact: support@yourwebsite.com (replace with your support email)

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [Google Fonts](https://fonts.google.com)

---

**Version**: 1.0  
**Last Updated**: February 2026  
**Built with** ❤️ **for Indian Coaching Institutes**
