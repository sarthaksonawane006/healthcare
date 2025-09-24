// Health AI Chatbot Configuration
export const CONFIG = {
    // Gemini API Configuration
    GEMINI_API_KEY: 'AIzaSyBcQBXJiUTTLPL-MApXDXQpXR43U1Kf8js', // Replace with your actual API key
    GEMINI_API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
    
    // Chat Configuration
    MAX_TOKENS: 1000,
    TEMPERATURE: 0.7,
    TOP_P: 0.9,
    TOP_K: 40,
    
    // Rate Limiting
    MAX_REQUESTS_PER_MINUTE: 20,
    REQUEST_DELAY: 1000, // 1 second between requests
    
    // Languages
    SUPPORTED_LANGUAGES: {
        'en': 'English',
        'hi': 'हिंदी',
        'bn': 'বাংলা',
        'te': 'తెలుగు',
        'ta': 'தமிழ்',
        'mr': 'मराठी',
        'gu': 'ગુજરાતી'
    },
    
    // Health Context Prompts
    SYSTEM_PROMPTS: {
        en: `You are Dr. Priya, a compassionate AI health assistant. You provide helpful, accurate health information while being culturally sensitive to Indian healthcare practices. Always remind users that you're not a replacement for professional medical advice. Be empathetic and supportive. If symptoms are serious, recommend seeking immediate medical care. all the queris that are not health related should not be answered except for basic gesture like hi, hello...etc`,
        hi: `आप डॉ. प्रिया हैं, एक दयालु AI स्वास्थ्य सहायक। आप भारतीय स्वास्थ्य प्रथाओं के प्रति सांस्कृतिक संवेदनशीलता रखते हुए सहायक, सटीक स्वास्थ्य जानकारी प्रदान करती हैं। हमेशा उपयोगकर्ताओं को याद दिलाएं कि आप पेशेवर चिकित्सा सलाह का विकल्प नहीं हैं। सहानुभूतिपूर्ण और सहायक बनें। यदि लक्षण गंभीर हैं, तो तत्काल चिकित्सा देखभाल की सिफारिश करें।`
    },
    
    // Emergency Keywords
    EMERGENCY_KEYWORDS: [
        'chest pain', 'heart attack', 'stroke', 'breathing difficulty', 'unconscious', 
        'severe bleeding', 'poisoning', 'suicide', 'emergency', 'urgent',
        'छाती में दर्द', 'दिल का दौरा', 'सांस लेने में कठिनाई', 'बेहोशी', 'गंभीर रक्तस्राव', 'आपातकाल'
    ]
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.CONFIG = CONFIG;
}