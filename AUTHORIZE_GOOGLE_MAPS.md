# 🔑 Authorize Emergent Platform to Use Your Google Maps API Key

## 📋 Step-by-Step Instructions

### 1. Go to Google Cloud Console
Visit: https://console.cloud.google.com/apis/credentials

### 2. Find Your API Key
Click on your API key: `AIzaSyDwJOK-SETOm73rXDHdPXdaR_GtEI9lr0k`

### 3. Configure Application Restrictions

Under **"Application restrictions"**:
- Select: **"HTTP referrers (websites)"**

### 4. Add These Authorized Referrers

Click **"ADD AN ITEM"** and add each of these URLs:

```
# For Emergent Platform (Your workspace)
*.emergentagent.com/*
https://*.emergentagent.com/*
*.preview.emergentagent.com/*

# For localhost development
http://localhost:3000/*
http://127.0.0.1:3000/*
http://localhost:8001/*

# Wildcard for all Emergent subdomains
*.emergent.sh/*
https://*.emergent.sh/*
```

### 5. API Restrictions (Recommended)

Under **"API restrictions"**:
- Select: **"Restrict key"**
- Check only these APIs:
  - ✅ Maps JavaScript API
  - ✅ Directions API
  - ✅ Places API (optional)
  - ✅ Geocoding API (optional)

### 6. Save Changes
- Click **"SAVE"** button at the bottom
- Wait **1-2 minutes** for changes to propagate globally

---

## 🎯 Quick Copy-Paste List

Copy these one by one into the "Website restrictions" field:

```
*.emergentagent.com/*
*.preview.emergentagent.com/*
http://localhost:3000/*
http://127.0.0.1:3000/*
```

---

## 🔍 Visual Guide

**Where to add:**
```
Google Cloud Console
→ APIs & Services
→ Credentials
→ Click your API key
→ Application restrictions: "HTTP referrers"
→ Website restrictions: Click "ADD AN ITEM"
→ Paste each URL above
→ Click SAVE
```

---

## ⏱️ After Adding Referrers

**Wait Time:** 1-2 minutes for Google to update globally

**Then Test:**
1. Refresh your browser (Ctrl+F5 or Cmd+Shift+R)
2. Login to dashboard
3. Maps should load with no errors!

---

## ✅ What This Does

These referrers tell Google:
- ✅ Allow API calls from Emergent platform
- ✅ Allow API calls from localhost (for development)
- ✅ Block all other domains (security)

---

## 🆘 If Still Not Working

### Option A: Temporarily Remove All Restrictions
1. Under **"Application restrictions"**
2. Select: **"None"** (for testing only)
3. Click SAVE
4. Test if maps work
5. If yes, add back referrers one by one to find the right format

### Option B: Check Console Errors
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for Google Maps errors
4. Share the error message with me

---

## 📊 Expected Result

**Before Adding Referrers:**
```
❌ Error: RefererNotAllowedMapError
❌ "This page didn't load Google Maps correctly"
```

**After Adding Referrers:**
```
✅ Google Maps loads successfully
✅ See ambulances, emergencies, riders on map
✅ Routes calculate automatically
✅ Info windows work on marker click
```

---

## 🎉 Once Working

Your complete system will have:
- ✅ Real-time map with live positions
- ✅ Route calculation and navigation
- ✅ Interactive markers
- ✅ Full dashboard functionality
- ✅ Mobile app with GPS tracking

**Add those referrers and let me know when done - I'll help test! 🗺️**
