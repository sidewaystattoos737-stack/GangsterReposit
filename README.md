# Skeleton Bay Ink - Tattoo Studio Website

## Overview

This is the GitHub repository for **Skeleton Bay Ink**, a custom tattoo studio website built with **Base44** and deployed on **Netlify**.

**Live Site:** Your Netlify URL (to be added after first deploy)

## What's in This Repository

- **index.html** — The complete website code (HTML + CSS + JavaScript in one file)
- **netlify.toml** — Netlify deployment configuration
- **.gitignore** — Files to exclude from version control
- **README.md** — This file

## Features

- 🎨 **Dark, moody design** with gothic undertones
- 📱 **Fully responsive** (desktop, tablet, mobile)
- 🎯 **Conversion-focused** with booking form and CTA buttons
- ⚡ **Fast performance** — single HTML file, no build process
- 🎭 **Custom animations** — floating logo, scroll effects, hover states
- 🌊 **6 tattoo styles** featured (Custom Design, Blackwork, Color Realism, Neo-Traditional, Cover-Ups, Touch-Ups)

## How to Use This Repo

### 1. **Make Changes**
- Edit `index.html` directly in your text editor or Base44
- Update colors, text, images, or add new sections

### 2. **Push to GitHub**
```bash
git add .
git commit -m "Update [feature name]"
git push
```

### 3. **Netlify Auto-Deploys**
- Once pushed to GitHub, Netlify automatically deploys your changes to the live site
- No manual file uploads needed!

## Deployment Setup (First Time Only)

1. **Go to [netlify.com](https://netlify.com)** and sign in
2. **Click "New site from Git"**
3. **Choose GitHub** and select `sidewaystattoos737-stack/GangsterReposit`
4. **Deploy settings:**
   - Build command: (leave blank — we don't need one)
   - Publish directory: `/` (root)
5. **Click "Deploy"**

Netlify will automatically deploy any future changes you push to this repository.

## File Structure

```
GangsterReposit/
├── index.html          ← Your website (edit here)
├── netlify.toml        ← Netlify config (don't touch)
├── .gitignore          ← Git ignore rules
└── README.md           ← This file
```

## Next Steps

- [ ] Replace placeholder images with your own tattoo photos
- [ ] Update artist names and specialties
- [ ] Add your actual contact info
- [ ] Set up booking form backend (Formspree, Netlify Forms, etc.)
- [ ] Connect domain in Squarespace → use Netlify nameservers
- [ ] Add Instagram feed or gallery
- [ ] Monitor live site for any issues

## Editing Tips

**In the HTML file:**
- Search for `TODO:` or placeholder text to find areas to update
- Replace image URLs: Look for `https://media.base44.com/...` to add your own photos
- Update contact info: Phone, email, address, hours
- Modify colors: Search for CSS variables like `--blood`, `--ember`, `--bone`

## Questions?

- **Netlify Docs:** https://docs.netlify.com
- **GitHub Help:** https://docs.github.com
- **Base44:** https://base44.com

---

**Last Updated:** July 24, 2026
