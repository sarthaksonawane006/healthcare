# Simple AI Health Chatbot - Setup Instructions

## Quick Setup (3 Steps)

### Step 1: Get Your Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key

### Step 2: Add Your API Key
1. Open the file: `public/simple-chatbot.js`
2. Find line 4: `this.apiKey = 'AIzaSyBcQBXJiUTTLPL-MApXDXQpXR43U1Kf8js';`
3. Replace `AIzaSyBcQBXJiUTTLPL-MApXDXQpXR43U1Kf8js` with your actual API key
4. Save the file

### Step 3: Test the Chatbot
1. Open `pages/ai_chat_interface_health_conversation_portal.html` in your web browser
2. Try asking: "What is diabetes?" or "I have a headache and fever"
3. The AI should respond with medical information

## What You'll Get

✅ **20+ Major Diseases**: Diabetes, Hypertension, Asthma, Heart Disease, Cancer, Mental Health, etc.
✅ **Complete Disease Info**: Symptoms, causes, treatments, prevention for each disease
✅ **Smart AI Responses**: Uses Gemini AI + medical database for accurate answers
✅ **Emergency Detection**: Automatically detects urgent situations
✅ **Fallback System**: Works even if AI fails, using local medical database
✅ **Simple & Clean**: Easy to use interface

## Sample Questions to Try

- "What are the symptoms of diabetes?"
- "Tell me about high blood pressure"
- "I have chest pain and shortness of breath"
- "How do I manage asthma?"
- "What causes depression?"
- "I have a fever and headache"

## Files Created

- `public/medical-database.json` - Complete disease database (20+ diseases)
- `public/simple-chatbot.js` - Working AI chatbot service
- `pages/ai_chat_interface_health_conversation_portal.html` - Clean chat interface

## Troubleshooting

**Problem**: "Please configure your Gemini API key"
**Solution**: Make sure you replaced the API key in `simple-chatbot.js`

**Problem**: Chat not responding
**Solution**: Check browser console (F12) for errors, verify API key is correct

**Problem**: "Medical database failed to load"
**Solution**: Make sure `medical-database.json` is in the `public` folder

## API Key Safety

⚠️ **Important**: 
- Never share your API key
- Don't commit it to version control
- For production, use environment variables

That's it! Your chatbot should now work with comprehensive medical knowledge and AI responses.

## Medical Database Includes

**Major Diseases**: Diabetes, Hypertension, Asthma, Tuberculosis, Malaria, Dengue, Typhoid, Hepatitis, Pneumonia, Heart Disease, Stroke, Kidney Disease, Lung Cancer, Depression, Anxiety, Arthritis, Migraine, Gastritis, UTI, Thyroid disorders

**For Each Disease**:
- Complete symptom list
- Causes and risk factors  
- Treatment options
- Prevention methods
- Specialist recommendations
- Severity classification

**Plus**: Common symptoms, emergency indicators, and general health tips!