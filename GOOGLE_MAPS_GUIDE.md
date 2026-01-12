# 🗺️ How to Add Your Google Maps API Key (Step-by-Step)

## 🎯 Quick Guide - 3 Minutes

### Step 1: I'll Give You My API Key

When you're ready, you'll give me your Google Maps API key. It will look something like:
```
AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

### Step 2: I'll Add It Securely

I'll execute this command to add it to your app:

```bash
# Navigate to frontend directory
cd /app/frontend

# Add your API key to .env file (securely)
echo "REACT_APP_GOOGLE_MAPS_API_KEY=YOUR_KEY_HERE" >> .env

# Restart frontend to pick up the change
sudo supervisorctl restart frontend
```

### Step 3: Verify It Works

1. Open your app at `http://localhost:3000`
2. Login as admin (admin/demo123)
3. Go to dashboard
4. You should see real Google Maps with markers instead of placeholder!

---

## 🔒 Security: Why This is Safe

### ✅ Your API Key is Protected Because:

1. **Not in Git**
   - The `.env` file is in `.gitignore`
   - It will NEVER be committed to GitHub
   - It stays only in your private workspace

2. **Only in Environment**
   - Stored as environment variable
   - React will bundle it safely
   - Not visible in public URLs

3. **You Can Restrict It**
   On Google Cloud Console, you can:
   - Limit it to specific domains (your production URL)
   - Limit it to specific APIs (only Maps)
   - Set daily quotas
   - Monitor usage

---

## 📊 What Happens When You Add the Key?

### Before (Without Key):
- Maps show placeholder message
- Says "Add your Google Maps API key"
- Everything else works fine

### After (With Key):
- ✅ Real Google Maps loads
- ✅ Shows ambulance positions (blue markers)
- ✅ Shows emergency locations (red markers with pulse)
- ✅ Shows corridor riders (green markers)
- ✅ Shows hospitals (purple markers)
- ✅ Calculates and displays routes
- ✅ Click markers to see info windows
- ✅ Navigation works on mobile app

---

## 🚀 Where Maps Are Used

### 1. Control Dashboard
- **Live View tab** - Full map with all entities
- Shows real-time positions
- Interactive markers

### 2. Mobile App - Map Screen
- **Navigation with routing**
- Turn-by-turn directions
- From ambulance → pickup → hospital
- Updates every 5 seconds with GPS

### 3. Corridor Rider Mode
- Shows rider's position
- Shows incoming ambulance
- Junction coordination

---

## 🎯 Ready to Add Your Key?

Just share your Google Maps API key with me and say:
**"Add my Google Maps API key: AIzaSy..."**

I'll add it securely to `/app/frontend/.env` and restart the frontend.

---

## 🛠️ Alternative: Add It Yourself

If you prefer to add it manually:

1. **Open the file:**
   ```bash
   nano /app/frontend/.env
   ```

2. **Add this line** (replace with your key):
   ```
   REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

3. **Save and exit:**
   - Press `Ctrl + X`
   - Press `Y` to confirm
   - Press `Enter`

4. **Restart frontend:**
   ```bash
   sudo supervisorctl restart frontend
   ```

5. **Done!** Maps should now work.

---

## ⚠️ Important Notes

### The Key Goes in Frontend .env (NOT Backend)
- ✅ **Correct**: `/app/frontend/.env`
- ❌ **Wrong**: `/app/backend/.env`

### The Variable Name Must Be Exact
- ✅ **Correct**: `REACT_APP_GOOGLE_MAPS_API_KEY`
- ❌ **Wrong**: `GOOGLE_MAPS_API_KEY` (missing REACT_APP_ prefix)

### Restart Required
- After adding the key, you **must restart** frontend
- Otherwise React won't see the new variable

---

## 🎉 That's It!

Once your key is added:
1. Real Google Maps will load everywhere
2. All positions will be displayed
3. Routes will be calculated automatically
4. Info windows will work
5. Everything will be interactive

**Your emergency response system will be fully operational with live mapping! 🚑🗺️**
