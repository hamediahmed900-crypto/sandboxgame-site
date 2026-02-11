# 🚀 Deployment Checklist for SandboxGame.fun

## ✅ Completed

- [x] **Content Creation**
  - [x] Homepage (index.html) with embedded game
  - [x] How to Play guide (how-to-play.html)
  - [x] Elements reference (elements.html)
  - [x] Advanced tips (tips.html)
  - [x] Blog/comparison (blog.html)
  - [x] Community showcase (community.html)

- [x] **SEO Optimization**
  - [x] Meta descriptions on all pages
  - [x] Keyword-rich titles
  - [x] Internal linking structure
  - [x] Semantic HTML
  - [x] Mobile responsive design

## ⏳ Waiting For

- [ ] **Domain Purchase**
  - Domain: `sandboxgame.fun`
  - Status: Alice will purchase
  - Provider: TBD (suggest Cloudflare or Namecheap)

## 🔄 Next Steps (After Domain)

### Step 1: Create GitHub Account

```bash
1. Go to github.com/signup
2. Email: hamediahmed900@gmail.com
3. Username: (suggest: hamediahmed900 or sandboxgame)
4. Password: (will need SMS verification - ask Alice)
5. Verify email
```

### Step 2: Create GitHub Repository

```bash
1. Click "New Repository"
2. Name: sandboxgame-site
3. Description: "SandboxGame.fun - Sandboxels Physics Game Portal"
4. Public repository
5. Don't initialize with README (we have one)
6. Create repository
```

### Step 3: Upload Files

Option A - Via Web Interface (Easier):
```
1. On repo page, click "uploading an existing file"
2. Drag all files from /home/node/.openclaw/workspace/sandboxgame-site
3. Commit changes
```

Option B - Via Git (if we have CLI access):
```bash
cd /home/node/.openclaw/workspace/sandboxgame-site
git init
git add .
git commit -m "Initial commit - SandboxGame.fun launch"
git branch -M main
git remote add origin https://github.com/hamediahmed900/sandboxgame-site.git
git push -u origin main
```

### Step 4: Create Cloudflare Account

```bash
1. Go to dash.cloudflare.com
2. Sign up with: hamediahmed900@gmail.com
3. Password: (use same or different - your choice)
4. Verify email (may need SMS - ask Alice)
```

### Step 5: Deploy to Cloudflare Pages

```bash
1. Cloudflare Dashboard → Pages
2. "Create a project"
3. "Connect to Git"
4. Select GitHub → Authorize Cloudflare
5. Select repository: sandboxgame-site
6. Configure build:
   - Project name: sandboxgame
   - Production branch: main
   - Build command: (leave empty)
   - Build output directory: /
7. Click "Save and Deploy"
8. Wait ~1 minute for deployment
```

### Step 6: Add Custom Domain

```bash
1. Pages → sandboxgame → Custom domains
2. Click "Set up a custom domain"
3. Enter: sandboxgame.fun
4. Cloudflare will show DNS records needed:
   - CNAME: sandboxgame-site.pages.dev
5. If domain is on Cloudflare: automatic
6. If domain elsewhere: add CNAME manually
7. Wait for SSL certificate (2-10 minutes)
```

### Step 7: Configure Domain DNS (If Not on Cloudflare)

If `sandboxgame.fun` is registered elsewhere:

```
Add CNAME record:
Name: @ (or blank for root domain)
Type: CNAME
Value: sandboxgame-site.pages.dev
TTL: Auto or 3600

Add CNAME for www:
Name: www
Type: CNAME  
Value: sandboxgame-site.pages.dev
TTL: Auto or 3600
```

### Step 8: Post-Launch SEO

```bash
1. Google Search Console
   - Go to search.google.com/search-console
   - Add property: sandboxgame.fun
   - Verify via DNS or HTML file
   - Submit sitemap (we'll create one)

2. Bing Webmaster Tools
   - webmaster.bing.com
   - Add site
   - Import from Google Search Console

3. Create sitemap.xml (I'll do this next)

4. Submit to directories:
   - alternativeto.net
   - itch.io (tag: browser-game)
   - Reddit /r/WebGames
   - Discord gaming servers
```

## 🔧 Optional Enhancements (Later)

- [ ] Add Google Analytics
- [ ] Add Google AdSense (for monetization)
- [ ] Create sitemap.xml
- [ ] Add robots.txt
- [ ] Set up email (contact@sandboxgame.fun)
- [ ] Create social media (Twitter, Instagram)
- [ ] Add newsletter signup
- [ ] Add comment system (Disqus)
- [ ] Add user-submitted creations form

## 📊 Success Metrics (Track After 30 Days)

- Google Search Console impressions
- Click-through rate (CTR)
- Average position for keywords
- Total visitors (Google Analytics)
- Bounce rate
- Time on site

## 🎯 Keyword Targets

Primary:
- sandboxels
- falling sand game
- physics sandbox game
- browser physics game

Secondary:
- powder toy alternative
- free physics games
- online sandbox games 2026

Long-tail:
- how to play sandboxels
- sandboxels element combinations
- best physics sandbox games

## 📝 Notes

- All files are static HTML/CSS (fast, free hosting)
- No backend needed (zero maintenance)
- Game embedded from official source (always updated)
- Mobile-responsive (works on all devices)
- SEO-optimized (should rank within weeks)

## 🚨 Troubleshooting

**If GitHub asks for SSH key:**
- Use HTTPS instead (easier)
- Or I can generate SSH key if needed

**If Cloudflare Pages build fails:**
- Check it's a static site (no build command needed)
- Ensure all files are in root directory

**If domain doesn't connect:**
- Wait 24-48 hours for DNS propagation
- Check CNAME record is correct
- Ensure SSL certificate activated

## 💬 Communication

When you have the domain:
1. Send me domain name
2. Send me where it's registered (Namecheap, Cloudflare, etc.)
3. I'll guide you through DNS or do it myself if you give access

---

**Status:** ✅ Ready for deployment, just need domain!
**Last Updated:** 2026-02-10
