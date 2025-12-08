# Favicon Setup Guide

## Current Favicon Setup

The website is configured to use multiple favicon sizes for better browser and device support.

## Required Favicon Files

Place these files in the `public` folder:

### Standard Favicons
- `favicon.ico` (16x16, 32x32, 48x48) - ✅ Already exists
- `favicon-16x16.png`
- `favicon-32x32.png`
- `favicon-96x96.png`
- `favicon-192x192.png`
- `favicon-512x512.png`

### Apple Touch Icons
- `apple-icon-57x57.png`
- `apple-icon-60x60.png`
- `apple-icon-72x72.png`
- `apple-icon-76x76.png`
- `apple-icon-114x114.png`
- `apple-icon-120x120.png`
- `apple-icon-144x144.png`
- `apple-icon-152x152.png`
- `apple-icon-180x180.png`

### Android Chrome Icons
- `android-chrome-192x192.png`
- `android-chrome-512x512.png`

### Microsoft Tiles
- `mstile-144x144.png`
- `browserconfig.xml`

## How to Generate Favicons

### Option 1: Online Favicon Generator (Recommended)

1. Go to [Favicon.io](https://favicon.io/) or [RealFaviconGenerator](https://realfavicongenerator.net/)
2. Upload your logo (`public/assets/images/wotzap-logo.png`)
3. Generate all favicon sizes
4. Download the generated files
5. Place all files in the `public` folder

### Option 2: Using Image Editing Software

1. Open your logo in an image editor (Photoshop, GIMP, etc.)
2. Resize to each required size
3. Export as PNG for each size
4. Save as `favicon-{size}x{size}.png` in the `public` folder

### Option 3: Quick Setup (Using Existing Logo)

If you want to quickly create favicons from the existing logo:

1. Use the logo at: `public/assets/images/wotzap-logo.png`
2. Generate favicons using an online tool
3. Replace the existing `favicon.ico` if needed

## Browserconfig.xml (Optional)

Create `public/browserconfig.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<browserconfig>
    <msapplication>
        <tile>
            <square150x150logo src="/mstile-144x144.png"/>
            <TileColor>#4F46E5</TileColor>
        </tile>
    </msapplication>
</browserconfig>
```

## Testing

After adding favicons:

1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+F5)
3. Check favicon appears in browser tab
4. Test on mobile devices
5. Check manifest.json in browser DevTools

## Current Status

✅ HTML favicon links configured
✅ Manifest.json updated
⚠️ Favicon image files need to be generated and added to `public` folder

## Quick Start

1. Visit: https://realfavicongenerator.net/
2. Upload: `public/assets/images/wotzap-logo.png`
3. Configure settings
4. Generate and download
5. Extract files to `public` folder
6. Done! 🎉

