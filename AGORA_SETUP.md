# Agora Video Call Setup Guide

## Error: "invalid vendor key, can not find appid"

This error occurs when Agora credentials are missing or incorrectly configured. Follow these steps to fix it:

## Step 1: Get Agora Credentials

1. **Sign up for Agora.io**
   - Go to https://www.agora.io/
   - Click "Sign Up" and create a free account
   - Agora offers 10,000 free minutes per month

2. **Create a Project**
   - Log in to the Agora Console: https://console.agora.io/
   - Click "Create" to create a new project
   - Give it a name (e.g., "Healthcare Platform")

3. **Get Your App ID**
   - In your project dashboard, you'll see your **App ID**
   - Copy this value (it's a long alphanumeric string)

4. **Generate App Certificate**
   - In the same project, look for "App Certificate" section
   - If it's not enabled, click "Enable" or "Generate"
   - Copy the **App Certificate** value (it's a long string)

## Step 2: Configure Backend

1. **Open your backend `.env` file**
   - Location: `backend/.env`
   - If it doesn't exist, create it

2. **Add the following lines:**
   ```env
   AGORA_APP_ID=your_app_id_here
   AGORA_APP_CERTIFICATE=your_app_certificate_here
   ```

3. **Replace the placeholder values:**
   - Replace `your_app_id_here` with your actual App ID from Agora Console
   - Replace `your_app_certificate_here` with your actual App Certificate

   Example:
   ```env
   AGORA_APP_ID=a1b2c3d4e5f6g7h8i9j0
   AGORA_APP_CERTIFICATE=abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
   ```

4. **Save the file**

## Step 3: Restart Backend Server

After adding the credentials, you **must restart your backend server** for the changes to take effect:

```bash
# Stop your current backend server (Ctrl+C)
# Then start it again
cd backend
npm start
# or if using nodemon
npm run dev
```

## Step 4: Verify Setup

1. Try launching a video call again
2. The error should be resolved
3. You should see the video call interface

## Troubleshooting

### Still getting errors?

1. **Check your `.env` file:**
   - Make sure there are no extra spaces
   - Make sure values are not wrapped in quotes (unless they contain spaces)
   - Make sure the file is saved

2. **Check backend logs:**
   - Look at your backend console for error messages
   - It will show if credentials are missing or invalid

3. **Verify credentials:**
   - Go back to Agora Console
   - Make sure you copied the correct App ID and Certificate
   - App ID is usually shorter (10-32 characters)
   - App Certificate is longer (40+ characters)

4. **Check environment variables:**
   - Make sure your backend is reading the `.env` file
   - The backend uses `dotenv` package to load environment variables

## Need Help?

- Agora Documentation: https://docs.agora.io/
- Agora Support: https://www.agora.io/en/support/

