# Installation Guide - PulseAI Dashboard v1.0

Complete step-by-step guide for installing and running PulseAI Dashboard on your system.

## Prerequisites Checklist

Before you begin, ensure you have:

- **Node.js 18.0+** ([Download here](https://nodejs.org/en/download/))
- **Package Manager** - One of:
  - npm (comes with Node.js)
  - pnpm (recommended) - `npm install -g pnpm`
  - yarn - `npm install -g yarn`
  - bun - `npm install -g bun`
- **Git** (optional, for version control)
- **Code Editor** - VS Code recommended
- **Modern Browser** - Chrome, Firefox, Safari, or Edge

## Step-by-Step Installation

### Step 1: Extract the Project

```bash
# Extract the zip file to your desired location
unzip pulseai-dashboard-v1.0.zip
cd pulseai-dashboard
```

### Step 2: Install Dependencies

Choose ONE of the following commands based on your preferred package manager:

**Using pnpm (Recommended):**
```bash
pnpm install
```

**Using npm:**
```bash
npm install
```

**Using yarn:**
```bash
yarn install
```

**Using bun:**
```bash
bun install
```

This will install all required packages including:
- react@19
- next@16
- tailwindcss@4
- typescript
- lucide-react
- recharts
- And dependencies

### Step 3: Verify Installation

Check that everything installed correctly:

```bash
pnpm list          # Lists all installed packages
node --version     # Should be 18.0 or higher
npm --version      # Should work
```

### Step 4: Run Development Server

```bash
pnpm dev
```

You should see output like:
```
> next dev
  ▲ Next.js 16.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local
  ✓ Ready in 2.1s
```

### Step 5: Open in Browser

1. Open your browser
2. Navigate to `http://localhost:3000`
3. You should see the PulseAI Dashboard

## Common Issues & Troubleshooting

### Issue: "Command not found: pnpm"

**Solution:** Install pnpm globally
```bash
npm install -g pnpm
```

### Issue: "Port 3000 already in use"

**Solution:** Change the port
```bash
pnpm dev -p 3001    # Uses port 3001 instead
```

Or kill the process using port 3000:
```bash
# On macOS/Linux
lsof -i :3000
kill -9 <PID>

# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue: "Module not found" errors

**Solution:** Reinstall dependencies
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Issue: TypeScript errors on startup

**Solution:** Clear Next.js cache
```bash
rm -rf .next
pnpm dev
```

### Issue: "Cannot find module 'react'"

**Solution:** Make sure all dependencies are installed
```bash
pnpm install --force
```

## Project Structure

```
pulseai-dashboard/
├── app/
│   ├── page.tsx              # Main dashboard
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── sidebar.tsx           # Navigation
│   ├── header.tsx            # Top bar
│   ├── metrics-cards.tsx     # KPI cards
│   ├── performance-chart.tsx # Chart
│   ├── campaign-table.tsx    # Table
│   ├── ai-insights.tsx       # AI panel
│   └── chatbot.tsx           # Chat assistant
├── public/                   # Static assets
├── node_modules/             # Dependencies (auto-created)
├── package.json              # Project config
├── tsconfig.json             # TypeScript config
├── next.config.mjs           # Next.js config
└── tailwind.config.js        # Tailwind config
```

## Development Workflow

### Editing Components

Edit component files in `components/` folder:

```tsx
// Example: Edit metrics-cards.tsx
export function MetricsCards() {
  // Your changes here
}
```

Changes will **hot-reload** automatically in the browser.

### Modifying Styles

Edit Tailwind classes directly in components:

```tsx
// Change styling - hot-reload works
className="bg-primary text-white p-4"
```

### Changing Colors

Edit color variables in `app/globals.css`:

```css
:root {
  --primary: oklch(0.55 0.3 290);  /* Change this */
  --accent: oklch(0.55 0.25 200);  /* Or this */
}
```

## Production Build

### Create Optimized Build

```bash
pnpm build
```

This creates:
- Optimized bundle in `.next/` folder
- Minified code and assets
- Production-ready application

### Test Production Build Locally

```bash
pnpm build
pnpm start
```

Visit `http://localhost:3000` to test the production build.

## Deployment Options

### Option 1: Vercel (Recommended)

**Easiest option - where Next.js is made:**

1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-url>
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Deploy (automatic)

### Option 2: Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Deploy:
   ```bash
   pnpm build
   netlify deploy --prod --dir=.next
   ```

### Option 3: Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build
CMD ["pnpm", "start"]
```

Build and run:
```bash
docker build -t pulseai-dashboard .
docker run -p 3000:3000 pulseai-dashboard
```

### Option 4: Self-Hosted

1. Build the project:
   ```bash
   pnpm build
   ```

2. Transfer `.next/`, `public/`, `package.json` to server

3. Install on server:
   ```bash
   pnpm install --production
   pnpm start
   ```

4. Use process manager (pm2, systemd, etc.)

## Environment Variables (Optional)

For future integrations, create `.env.local`:

```env
# API Endpoints (for future use)
NEXT_PUBLIC_API_URL=http://localhost:3000

# Analytics (optional)
NEXT_PUBLIC_ANALYTICS_ID=your_id_here
```

These are currently not required for v1.0.

## Customization Quick Start

### Change Color Scheme

**File:** `app/globals.css`

```css
/* Find :root section and modify: */
--primary: oklch(0.55 0.3 290);      /* Main color */
--accent: oklch(0.55 0.25 200);      /* Accent color */
--background: oklch(0.08 0 0);       /* Background */
```

### Change Font

**File:** `app/layout.tsx`

```tsx
import { YourFont } from 'next/font/google'

const yourFont = YourFont({ subsets: ['latin'] })
```

### Update Sample Data

**Files to edit:**
- `components/metrics-cards.tsx` - Metrics values
- `components/campaign-table.tsx` - Campaign list
- `components/ai-insights.tsx` - AI recommendations

## Performance Tips

### 1. Optimize Images
```tsx
import Image from 'next/image'

// Use Next.js Image component for auto-optimization
<Image src="/logo.png" width={100} height={100} />
```

### 2. Lazy Loading
Components auto-code-split in Next.js for better performance.

### 3. Caching
Production build automatically optimizes caching.

## Updating Project

### Check for Updates

Later versions will be available for purchase/download.

### Update Process

1. Download new version
2. Copy updated files
3. Keep your customizations safe
4. Run `pnpm install` if dependencies changed
5. Test thoroughly

## Next Steps

1. ✓ Installation complete
2. Explore the dashboard in dev mode
3. Customize colors and content
4. Integrate with your data
5. Deploy to production
6. Share with users!

## Support

**Having trouble?**

1. Check the FAQ in README.md
2. Review this guide again
3. Check Next.js docs: https://nextjs.org/docs
4. Email support: nuresamahendra07@gmail.com

---

**Happy developing! 🚀**

*PulseAI Dashboard v1.0 - Professional Marketing Analytics*
