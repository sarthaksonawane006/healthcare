# HealthBridge AI Chatbot Setup Guide

## Overview

This is a complete AI-powered health chatbot that integrates with Google's Gemini API to provide intelligent health assistance in multiple languages (English and Hindi). The chatbot includes a comprehensive knowledge base, symptom checker, and emergency detection.

## Features

✅ **AI-Powered Responses**: Uses Google Gemini API for intelligent health conversations
✅ **Knowledge Base**: Comprehensive health information in English and Hindi
✅ **Multilingual Support**: Full support for English and Hindi languages
✅ **Symptom Checker**: Interactive body diagram for symptom selection
✅ **Emergency Detection**: Automatically detects emergency keywords and alerts users
✅ **Voice Input**: Speech recognition for hands-free interaction
✅ **Chat History**: Persistent chat history with local storage
✅ **Rate Limiting**: Built-in protection against API abuse
✅ **Responsive Design**: Works on desktop and mobile devices

## Setup Instructions

### 1. Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### 2. Configure the API Key

1. Open the file: `public/config.js`
2. Replace `AIzaSyBcQBXJiUTTLPL-MApXDXQpXR43U1Kf8js` with your actual API key:

```javascript
GEMINI_API_KEY: 'your-actual-api-key-here',
```

### 3. Test the Setup

1. Open `pages/ai_chat_interface_health_conversation_portal.html` in a web browser
2. Try sending a message like "I have a headache"
3. The AI should respond with health guidance

## File Structure

```
healthcare/
├── pages/
│   └── ai_chat_interface_health_conversation_portal.html  # Main chat interface
├── public/
│   ├── config.js                    # API configuration
│   ├── chatbot-service.js          # Main chatbot service
│   └── health-knowledge-base.json  # Health information database
├── css/
│   └── main.css                    # Styling
└── SETUP_GUIDE.md                 # This file
```

## How It Works

### 1. Knowledge Base Integration
- The chatbot uses a local JSON knowledge base with health information
- Symptoms, conditions, and treatments are available in multiple languages
- Knowledge base is searched for relevant information before AI processing

### 2. AI Processing Flow
1. User sends a message
2. System checks for emergency keywords
3. Relevant knowledge is extracted from the local database
4. A context-aware prompt is built combining user message and knowledge
5. Gemini API is called with the enhanced prompt
6. Response is formatted and displayed to the user

### 3. Fallback System
- If Gemini API fails, the system uses the local knowledge base
- Ensures the chatbot always provides some response
- Graceful degradation for network issues

## Customization

### Adding New Health Topics

Edit `public/health-knowledge-base.json` to add new symptoms or conditions:

```json
{
  "symptoms": {
    "newSymptom": {
      "name": {
        "en": "English Name",
        "hi": "हिंदी नाम"
      },
      "description": {
        "en": "English description",
        "hi": "हिंदी विवरण"
      },
      "homeRemedies": {
        "en": ["Remedy 1", "Remedy 2"],
        "hi": ["उपाय 1", "उपाय 2"]
      }
    }
  }
}
```

### Modifying AI Behavior

Edit the system prompts in `public/config.js`:

```javascript
SYSTEM_PROMPTS: {
    en: `Your custom English prompt...`,
    hi: `आपका कस्टम हिंदी प्रॉम्प्ट...`
}
```

### Adding New Languages

1. Add language to `SUPPORTED_LANGUAGES` in `config.js`
2. Add translations to the knowledge base
3. Update the language selector in the HTML
4. Add system prompts for the new language

## Security Considerations

### API Key Security
⚠️ **Important**: Never commit your API key to version control
- Use environment variables in production
- Consider using a backend proxy for API calls
- Implement proper authentication for production use

### Rate Limiting
The chatbot includes built-in rate limiting:
- Maximum 20 requests per minute per user
- 1-second delay between requests
- Configurable in `config.js`

## Troubleshooting

### Common Issues

1. **"API key not configured" error**
   - Make sure you've replaced the placeholder API key in `config.js`

2. **"Failed to load knowledge base" error**
   - Check that `health-knowledge-base.json` is in the correct location
   - Ensure the JSON file is valid

3. **Chat not responding**
   - Check browser console for errors
   - Verify internet connection
   - Check Gemini API quota and billing

4. **Voice input not working**
   - Voice recognition requires HTTPS in production
   - Check browser permissions for microphone access

### Browser Console Debugging

Open browser Developer Tools (F12) and check the Console tab for error messages. Common log messages:

- `Health knowledge base loaded successfully` - Good!
- `Health chatbot initialized successfully` - Good!
- `Gemini API failed, using fallback` - API issue, but system still works
- `Failed to initialize chatbot` - Check file paths and API key

## Production Deployment

### Security Enhancements
1. Move API calls to a backend server
2. Implement user authentication
3. Add request logging and monitoring
4. Use HTTPS for all communications
5. Implement CORS policies

### Performance Optimizations
1. Implement response caching
2. Use a CDN for static assets
3. Compress the knowledge base
4. Implement lazy loading for chat history

### Monitoring
1. Set up API usage monitoring
2. Implement error tracking
3. Monitor response times
4. Track user engagement metrics

## Support

If you encounter issues:

1. Check this setup guide
2. Review browser console errors
3. Verify all file paths are correct
4. Ensure API key is valid and has proper permissions

## License

This project is for educational and demonstration purposes. Please ensure compliance with:
- Google's Gemini API terms of service
- Medical information disclaimers
- Data privacy regulations (GDPR, HIPAA, etc.)

---

**Disclaimer**: This chatbot is for informational purposes only and should not replace professional medical advice. Always consult healthcare professionals for medical concerns.