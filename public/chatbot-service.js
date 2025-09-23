// AI Health Chatbot Service
class HealthChatbotService {
    constructor() {
        this.knowledgeBase = null;
        this.chatHistory = [];
        this.currentLanguage = 'en';
        this.requestCount = 0;
        this.lastRequestTime = 0;
        
        this.init();
    }
    
    async init() {
        try {
            // Load knowledge base
            const response = await fetch('./health-knowledge-base.json');
            this.knowledgeBase = await response.json();
            console.log('Health knowledge base loaded successfully');
        } catch (error) {
            console.error('Failed to load knowledge base:', error);
        }
    }
    
    // Rate limiting check
    checkRateLimit() {
        const now = Date.now();
        const timeDiff = now - this.lastRequestTime;
        
        if (timeDiff < 60000) { // Within 1 minute
            if (this.requestCount >= CONFIG.MAX_REQUESTS_PER_MINUTE) {
                return false;
            }
        } else {
            this.requestCount = 0;
        }
        
        this.requestCount++;
        this.lastRequestTime = now;
        return true;
    }
    
    // Check for emergency keywords
    isEmergency(message) {
        const lowerMessage = message.toLowerCase();
        return CONFIG.EMERGENCY_KEYWORDS.some(keyword => 
            lowerMessage.includes(keyword.toLowerCase())
        );
    }
    
    // Get relevant knowledge from local database
    getRelevantKnowledge(message) {
        if (!this.knowledgeBase) return null;
        
        const lowerMessage = message.toLowerCase();
        let relevantInfo = [];
        
        // Check symptoms
        Object.keys(this.knowledgeBase.symptoms).forEach(symptom => {
            const symptomData = this.knowledgeBase.symptoms[symptom];
            const nameEn = symptomData.name.en.toLowerCase();
            const nameHi = symptomData.name.hi;
            
            if (lowerMessage.includes(nameEn) || lowerMessage.includes(nameHi)) {
                relevantInfo.push({
                    type: 'symptom',
                    data: symptomData
                });
            }
        });
        
        // Check conditions
        Object.keys(this.knowledgeBase.conditions).forEach(condition => {
            const conditionData = this.knowledgeBase.conditions[condition];
            const nameEn = conditionData.name.en.toLowerCase();
            const nameHi = conditionData.name.hi;
            
            if (lowerMessage.includes(nameEn) || lowerMessage.includes(nameHi)) {
                relevantInfo.push({
                    type: 'condition',
                    data: conditionData
                });
            }
        });
        
        return relevantInfo.length > 0 ? relevantInfo : null;
    }
    
    // Build context-aware prompt
    buildPrompt(userMessage, relevantKnowledge) {
        let prompt = CONFIG.SYSTEM_PROMPTS[this.currentLanguage] || CONFIG.SYSTEM_PROMPTS.en;
        
        // Add knowledge context if available
        if (relevantKnowledge && relevantKnowledge.length > 0) {
            prompt += "\n\nRelevant medical information from knowledge base:\n";
            relevantKnowledge.forEach(item => {
                const data = item.data;
                prompt += `- ${data.name[this.currentLanguage] || data.name.en}\n`;
                if (data.description) {
                    prompt += `  Description: ${data.description[this.currentLanguage] || data.description.en}\n`;
                }
                if (data.homeRemedies) {
                    prompt += `  Home remedies: ${(data.homeRemedies[this.currentLanguage] || data.homeRemedies.en).join(', ')}\n`;
                }
            });
        }
        
        // Add chat history for context
        if (this.chatHistory.length > 0) {
            prompt += "\n\nRecent conversation:\n";
            this.chatHistory.slice(-3).forEach(msg => {
                prompt += `${msg.sender}: ${msg.message}\n`;
            });
        }
        
        prompt += `\n\nUser's current question: ${userMessage}\n\nPlease respond in ${this.currentLanguage === 'en' ? 'English' : 'Hindi'} in a helpful, empathetic manner. Keep responses concise but informative.`;
        
        return prompt;
    }
    
    // Call Gemini API
    async callGeminiAPI(prompt) {
        if (!CONFIG.GEMINI_API_KEY || CONFIG.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
            throw new Error('Gemini API key not configured');
        }
        
        const requestBody = {
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: CONFIG.TEMPERATURE,
                topK: CONFIG.TOP_K,
                topP: CONFIG.TOP_P,
                maxOutputTokens: CONFIG.MAX_TOKENS,
            }
        };
        
        const response = await fetch(`${CONFIG.GEMINI_API_URL}?key=${CONFIG.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });
        
        if (!response.ok) {
            throw new Error(`API request failed: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Invalid response format from Gemini API');
        }
    }
    
    // Generate fallback response from knowledge base
    generateFallbackResponse(message, relevantKnowledge) {
        if (relevantKnowledge && relevantKnowledge.length > 0) {
            const item = relevantKnowledge[0];
            const data = item.data;
            
            let response = `I found information about ${data.name[this.currentLanguage] || data.name.en}.\n\n`;
            
            if (data.description) {
                response += `${data.description[this.currentLanguage] || data.description.en}\n\n`;
            }
            
            if (data.homeRemedies) {
                response += `Here are some home remedies that might help:\n`;
                const remedies = data.homeRemedies[this.currentLanguage] || data.homeRemedies.en;
                remedies.forEach(remedy => {
                    response += `• ${remedy}\n`;
                });
                response += '\n';
            }
            
            if (data.seekHelp) {
                response += `⚠️ ${data.seekHelp[this.currentLanguage] || data.seekHelp.en}`;
            }
            
            response += '\n\nPlease remember that this information is for educational purposes only and should not replace professional medical advice.';
            
            return response;
        }
        
        // Generic fallback responses
        const fallbackResponses = {
            en: [
                "I understand you're looking for health guidance. While I can provide general information, I'd recommend consulting with a healthcare professional for personalized advice.",
                "Thank you for your question. For the most accurate assessment of your health concerns, please consider speaking with a qualified healthcare provider.",
                "I'm here to help with general health information, but for specific medical concerns, it's always best to consult with a doctor or healthcare professional."
            ],
            hi: [
                "मैं समझती हूं कि आप स्वास्थ्य मार्गदर्शन चाहते हैं। जबकि मैं सामान्य जानकारी प्रदान कर सकती हूं, व्यक्तिगत सलाह के लिए किसी स्वास्थ्य पेशेवर से सलाह लेने की सिफारिश करूंगी।",
                "आपके प्रश्न के लिए धन्यवाद। आपकी स्वास्थ्य संबंधी चिंताओं का सबसे सटीक मूल्यांकन के लिए, कृपया किसी योग्य स्वास्थ्य प्रदाता से बात करने पर विचार करें।",
                "मैं सामान्य स्वास्थ्य जानकारी में मदद करने के लिए यहां हूं, लेकिन विशिष्ट चिकित्सा चिंताओं के लिए, हमेशा डॉक्टर या स्वास्थ्य पेशेवर से सलाह लेना सबसे अच्छा होता है।"
            ]
        };
        
        const responses = fallbackResponses[this.currentLanguage] || fallbackResponses.en;
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    // Main chat processing function
    async processMessage(userMessage) {
        try {
            // Check rate limit
            if (!this.checkRateLimit()) {
                return {
                    success: false,
                    error: 'Rate limit exceeded. Please wait a moment before sending another message.',
                    message: this.currentLanguage === 'hi' ? 
                        'दर सीमा पार हो गई। कृपया दूसरा संदेश भेजने से पहले एक क्षण प्रतीक्षा करें।' :
                        'Rate limit exceeded. Please wait a moment before sending another message.'
                };
            }
            
            // Check for emergency
            if (this.isEmergency(userMessage)) {
                return {
                    success: true,
                    message: this.currentLanguage === 'hi' ? 
                        '🚨 यह एक आपातकालीन स्थिति लग रही है। कृपया तुरंत 102 (एम्बुलेंस) या 108 पर कॉल करें या निकटतम अस्पताल जाएं। मैं केवल सामान्य स्वास्थ्य जानकारी प्रदान कर सकती हूं।' :
                        '🚨 This appears to be an emergency situation. Please call 102 (Ambulance) or 108 immediately or go to the nearest hospital. I can only provide general health information.',
                    isEmergency: true
                };
            }
            
            // Get relevant knowledge
            const relevantKnowledge = this.getRelevantKnowledge(userMessage);
            
            let response;
            
            try {
                // Try Gemini API first
                const prompt = this.buildPrompt(userMessage, relevantKnowledge);
                response = await this.callGeminiAPI(prompt);
            } catch (apiError) {
                console.warn('Gemini API failed, using fallback:', apiError.message);
                // Use knowledge base fallback
                response = this.generateFallbackResponse(userMessage, relevantKnowledge);
            }
            
            // Add to chat history
            this.chatHistory.push(
                { sender: 'user', message: userMessage, timestamp: new Date() },
                { sender: 'ai', message: response, timestamp: new Date() }
            );
            
            // Keep only last 20 messages for context
            if (this.chatHistory.length > 20) {
                this.chatHistory = this.chatHistory.slice(-20);
            }
            
            return {
                success: true,
                message: response,
                hasKnowledgeBase: !!relevantKnowledge
            };
            
        } catch (error) {
            console.error('Error processing message:', error);
            
            return {
                success: false,
                error: error.message,
                message: this.currentLanguage === 'hi' ? 
                    'क्षमा करें, मुझे एक त्रुटि का सामना करना पड़ा। कृपया फिर से प्रयास करें।' :
                    'Sorry, I encountered an error. Please try again.'
            };
        }
    }
    
    // Set language
    setLanguage(language) {
        this.currentLanguage = language;
    }
    
    // Get chat history
    getChatHistory() {
        return this.chatHistory;
    }
    
    // Clear chat history
    clearHistory() {
        this.chatHistory = [];
    }
    
    // Save chat to localStorage
    saveChatHistory() {
        try {
            localStorage.setItem('healthbot_chat_history', JSON.stringify(this.chatHistory));
            localStorage.setItem('healthbot_language', this.currentLanguage);
        } catch (error) {
            console.warn('Failed to save chat history:', error);
        }
    }
    
    // Load chat from localStorage
    loadChatHistory() {
        try {
            const savedHistory = localStorage.getItem('healthbot_chat_history');
            const savedLanguage = localStorage.getItem('healthbot_language');
            
            if (savedHistory) {
                this.chatHistory = JSON.parse(savedHistory);
            }
            
            if (savedLanguage) {
                this.currentLanguage = savedLanguage;
            }
        } catch (error) {
            console.warn('Failed to load chat history:', error);
        }
    }
}

// Export for use in HTML
if (typeof window !== 'undefined') {
    window.HealthChatbotService = HealthChatbotService;
}