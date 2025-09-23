// Intelligent AI Health Chatbot
class SimpleHealthChatbot {
    constructor() {
        this.apiKey = 'AIzaSyDummy-Replace-With-Your-Actual-Key'; // Replace with your actual API key
        this.apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
        this.medicalData = null;
        this.isProcessing = false;
        this.conversationHistory = [];
        
        this.loadMedicalData();
    }
    
    // Load medical database with multiple path attempts
    async loadMedicalData() {
        const possiblePaths = [
            '../public/medical-database.json',
            './medical-database.json',
            'medical-database.json',
            '/public/medical-database.json'
        ];
        
        for (const path of possiblePaths) {
            try {
                const response = await fetch(path);
                if (response.ok) {
                    this.medicalData = await response.json();
                    console.log('Medical database loaded successfully from:', path);
                    console.log('Database structure:', Object.keys(this.medicalData));
                    if (this.medicalData.diseases) {
                        console.log('Available diseases:', Object.keys(this.medicalData.diseases));
                    }
                    if (this.medicalData.symptoms) {
                        console.log('Available symptoms:', Object.keys(this.medicalData.symptoms));
                    }
                    return;
                }
            } catch (error) {
                console.warn(`Failed to load from ${path}:`, error.message);
            }
        }
        
        console.error('Could not load medical database from any path, using fallback');
        // Use fallback database
        this.medicalData = this.getFallbackDatabase();
        console.log('Fallback database loaded with diseases:', Object.keys(this.medicalData.diseases));
        console.log('Fallback database loaded with symptoms:', Object.keys(this.medicalData.symptoms));
    }
    
    // Fallback medical database when file loading fails
    getFallbackDatabase() {
        return {
            diseases: {
                diabetes: {
                    name: "Diabetes Mellitus",
                    symptoms: ["Excessive thirst", "Frequent urination", "Blurred vision", "Fatigue", "Slow healing wounds", "Unexplained weight loss"],
                    causes: ["Genetics", "Obesity", "Sedentary lifestyle", "Poor diet", "Age", "High blood pressure"],
                    treatment: ["Blood sugar monitoring", "Insulin therapy", "Metformin", "Healthy diet", "Regular exercise", "Weight management"],
                    prevention: ["Maintain healthy weight", "Exercise regularly", "Eat balanced diet", "Limit processed foods", "Regular checkups"],
                    severity: "chronic",
                    specialist: "Endocrinologist"
                },
                hypertension: {
                    name: "High Blood Pressure",
                    symptoms: ["Headaches", "Shortness of breath", "Nosebleeds", "Chest pain", "Dizziness", "Vision problems"],
                    causes: ["Genetics", "High sodium diet", "Stress", "Obesity", "Smoking", "Excessive alcohol"],
                    treatment: ["ACE inhibitors", "Beta blockers", "Diuretics", "Low sodium diet", "Regular exercise", "Stress management"],
                    prevention: ["Limit salt intake", "Exercise regularly", "Maintain healthy weight", "Reduce stress", "Quit smoking"],
                    severity: "chronic",
                    specialist: "Cardiologist"
                },
                asthma: {
                    name: "Asthma",
                    symptoms: ["Shortness of breath", "Wheezing", "Chest tightness", "Coughing", "Difficulty sleeping"],
                    causes: ["Allergens", "Air pollution", "Exercise", "Cold air", "Stress", "Genetics"],
                    treatment: ["Bronchodilators", "Corticosteroids", "Leukotriene modifiers", "Avoid triggers", "Regular monitoring"],
                    prevention: ["Identify and avoid triggers", "Take medications as prescribed", "Monitor air quality", "Get vaccinated"],
                    severity: "chronic",
                    specialist: "Pulmonologist"
                },
                fever: {
                    name: "Fever",
                    symptoms: ["High body temperature", "Chills", "Sweating", "Headache", "Muscle aches", "Dehydration", "Loss of appetite", "Fatigue"],
                    causes: ["Viral infection", "Bacterial infection", "Heat exhaustion", "Medications", "Inflammatory conditions", "Food poisoning", "Flu", "COVID-19"],
                    treatment: ["Rest", "Fluids", "Fever reducers", "Cool compresses", "Light clothing", "Monitor temperature", "Seek medical care if persistent"],
                    prevention: ["Good hygiene", "Vaccinations", "Avoid sick people", "Proper nutrition", "Hand washing", "Stay hydrated"],
                    severity: "mild",
                    specialist: "General Practitioner"
                },
                gastroenteritis: {
                    name: "Gastroenteritis (Stomach Flu)",
                    symptoms: ["Stomach pain", "Nausea", "Vomiting", "Diarrhea", "Fever", "Dehydration", "Loss of appetite", "Abdominal cramps"],
                    causes: ["Viral infection", "Bacterial infection", "Food poisoning", "Contaminated water", "Poor hygiene", "Stress"],
                    treatment: ["Rest", "Clear fluids", "BRAT diet", "Oral rehydration", "Avoid dairy", "Gradual food reintroduction"],
                    prevention: ["Hand washing", "Food safety", "Clean water", "Proper cooking", "Avoid contaminated food"],
                    severity: "mild",
                    specialist: "General Practitioner"
                },
                common_cold: {
                    name: "Common Cold",
                    symptoms: ["Runny nose", "Sore throat", "Cough", "Sneezing", "Mild fever", "Headache", "Body aches", "Fatigue"],
                    causes: ["Viral infection", "Rhinovirus", "Seasonal changes", "Weakened immunity", "Close contact with infected person"],
                    treatment: ["Rest", "Fluids", "Throat lozenges", "Nasal decongestants", "Pain relievers", "Honey for cough"],
                    prevention: ["Hand washing", "Avoid sick people", "Boost immunity", "Adequate sleep", "Healthy diet"],
                    severity: "mild",
                    specialist: "General Practitioner"
                },
                food_poisoning: {
                    name: "Food Poisoning",
                    symptoms: ["Stomach pain", "Nausea", "Vomiting", "Diarrhea", "Fever", "Headache", "Dehydration", "Weakness"],
                    causes: ["Contaminated food", "Bacterial toxins", "Improper food storage", "Undercooked meat", "Poor hygiene"],
                    treatment: ["Rest", "Clear fluids", "Electrolyte replacement", "Avoid solid food initially", "Gradual diet return"],
                    prevention: ["Food safety", "Proper cooking", "Refrigeration", "Hand washing", "Check expiry dates"],
                    severity: "mild",
                    specialist: "General Practitioner"
                }
            },
            symptoms: {
                headache: {
                    description: "Pain in the head or neck area",
                    possible_diseases: ["Tension headache", "Migraine", "Sinusitis", "High blood pressure", "Dehydration"],
                    immediate_care: ["Rest in quiet, dark room", "Apply cold or warm compress", "Stay hydrated", "Take appropriate pain relievers"],
                    when_to_seek_help: "If severe, sudden, or accompanied by fever, vision changes, or neck stiffness"
                },
                fever: {
                    description: "Body temperature above normal (usually above 100.4°F/38°C)",
                    possible_diseases: ["Viral infection", "Bacterial infection", "COVID-19", "Flu", "Food poisoning"],
                    immediate_care: ["Rest", "Drink plenty of fluids", "Take fever reducers if needed", "Wear light clothing", "Cool baths"],
                    when_to_seek_help: "If fever is above 103°F (39.4°C), persistent for more than 3 days, or accompanied by severe symptoms"
                },
                chest_pain: {
                    description: "Pain or discomfort in the chest area",
                    possible_diseases: ["Heart attack", "Angina", "Pulmonary embolism", "Pneumonia", "Anxiety"],
                    immediate_care: ["Sit down and rest", "Take prescribed medications if any", "Loosen tight clothing", "Call for help if severe"],
                    when_to_seek_help: "Immediately if severe, crushing, or accompanied by shortness of breath, nausea, or sweating"
                },
                stomach_pain: {
                    description: "Pain or discomfort in the abdominal area",
                    possible_diseases: ["Gastroenteritis", "Food poisoning", "Indigestion", "Appendicitis", "Gastritis", "IBS"],
                    immediate_care: ["Rest", "Sip clear fluids", "Avoid solid food", "Apply heat pad", "Avoid pain medications initially"],
                    when_to_seek_help: "If severe, persistent, or accompanied by fever, vomiting, or signs of dehydration"
                },
                nausea: {
                    description: "Feeling of sickness with urge to vomit",
                    possible_diseases: ["Gastroenteritis", "Food poisoning", "Motion sickness", "Pregnancy", "Migraine"],
                    immediate_care: ["Sip clear fluids", "Rest", "Fresh air", "Ginger tea", "Avoid strong smells"],
                    when_to_seek_help: "If persistent, accompanied by severe pain, or signs of dehydration"
                },
                body_aches: {
                    description: "General muscle pain and soreness throughout the body",
                    possible_diseases: ["Flu", "Viral infection", "Fever", "Stress", "Overexertion"],
                    immediate_care: ["Rest", "Gentle stretching", "Warm bath", "Pain relievers if needed", "Stay hydrated"],
                    when_to_seek_help: "If severe, persistent, or accompanied by high fever or other concerning symptoms"
                },
                sore_throat: {
                    description: "Pain, scratchiness, or irritation in the throat",
                    possible_diseases: ["Common cold", "Strep throat", "Viral infection", "Allergies", "Dry air"],
                    immediate_care: ["Warm salt water gargles", "Throat lozenges", "Honey", "Stay hydrated", "Humidify air"],
                    when_to_seek_help: "If severe, persistent, difficulty swallowing, or accompanied by high fever"
                }
            }
        };
    }
    
    // Check if message indicates emergency
    isEmergency(message) {
        const emergencyWords = [
            'chest pain', 'heart attack', 'stroke', 'can\'t breathe', 'bleeding heavily',
            'unconscious', 'suicide', 'overdose', 'severe pain', 'emergency'
        ];
        
        const lowerMessage = message.toLowerCase();
        return emergencyWords.some(word => lowerMessage.includes(word));
    }
    
    // Find relevant medical information with smart matching
    findRelevantInfo(message) {
        if (!this.medicalData) {
            console.warn('Medical database not loaded yet');
            return [];
        }
        
        const lowerMessage = message.toLowerCase();
        let relevantInfo = [];
        
        // Enhanced keyword matching for diseases with natural language patterns
        const diseaseKeywords = {
            diabetes: ['diabetes', 'sugar', 'blood sugar', 'insulin', 'glucose', 'diabetic', 'high sugar'],
            hypertension: ['blood pressure', 'hypertension', 'high pressure', 'bp', 'high bp', 'pressure high'],
            asthma: ['asthma', 'breathing problem', 'wheezing', 'inhaler', 'cant breathe', 'shortness of breath'],
            depression: ['depression', 'sad', 'depressed', 'mental health', 'mood', 'feeling down', 'hopeless'],
            anxiety: ['anxiety', 'anxious', 'worry', 'panic', 'stress', 'nervous', 'worried'],
            tuberculosis: ['tb', 'tuberculosis', 'cough blood', 'night sweats', 'persistent cough'],
            malaria: ['malaria', 'mosquito', 'fever chills', 'shivering', 'high fever'],
            dengue: ['dengue', 'fever headache', 'body pain', 'platelets', 'severe headache'],
            coronary_heart_disease: ['heart attack', 'chest pain', 'heart disease', 'cardiac', 'heart problem'],
            stroke: ['stroke', 'paralysis', 'face drooping', 'speech problem', 'weakness one side'],
            cancer_lung: ['lung cancer', 'cancer', 'tumor', 'coughing blood', 'persistent cough'],
            migraine: ['migraine', 'severe headache', 'head pain', 'throbbing headache'],
            arthritis: ['arthritis', 'joint pain', 'stiff joints', 'rheumatism', 'joint stiffness'],
            fever: ['fever', 'temperature', 'high temperature', 'feverish', 'burning up', 'hot'],
            gastroenteritis: ['stomach flu', 'gastroenteritis', 'stomach bug', 'stomach upset', 'stomach virus'],
            common_cold: ['cold', 'common cold', 'runny nose', 'sneezing', 'stuffy nose'],
            food_poisoning: ['food poisoning', 'food poisoned', 'bad food', 'spoiled food', 'stomach infection']
        };
        
        // Check diseases with enhanced matching and error handling
        if (this.medicalData && this.medicalData.diseases) {
            Object.keys(diseaseKeywords).forEach(diseaseKey => {
                const keywords = diseaseKeywords[diseaseKey];
                if (keywords.some(keyword => lowerMessage.includes(keyword))) {
                    const disease = this.medicalData.diseases[diseaseKey];
                    if (disease) {
                        relevantInfo.push({
                            type: 'disease',
                            data: disease,
                            key: diseaseKey
                        });
                    }
                }
            });
        }
        
        // Enhanced symptom matching with natural language patterns
        const symptomKeywords = {
            fever: ['fever', 'temperature', 'hot', 'burning', 'feverish', 'high temperature', 'burning up', 'temp'],
            headache: ['headache', 'head pain', 'head ache', 'migraine', 'head hurts', 'head pounding', 'throbbing head'],
            chest_pain: ['chest pain', 'heart pain', 'chest ache', 'chest hurts', 'chest tight', 'chest pressure'],
            shortness_of_breath: ['breathless', 'breathing problem', 'shortness of breath', 'cant breathe', 'hard to breathe', 'difficulty breathing'],
            stomach_pain: ['stomach pain', 'belly pain', 'abdominal pain', 'tummy ache', 'stomach hurts', 'stomach ache', 'belly hurts', 'stomach aching'],
            fatigue: ['tired', 'fatigue', 'weakness', 'exhausted', 'no energy', 'feeling weak', 'very tired', 'drained'],
            nausea: ['nausea', 'nauseous', 'feeling sick', 'queasy', 'want to vomit', 'feel like throwing up'],
            body_aches: ['body aches', 'body pain', 'muscle pain', 'aching all over', 'sore muscles', 'body hurts'],
            sore_throat: ['sore throat', 'throat pain', 'throat hurts', 'scratchy throat', 'throat irritation']
        };
        
        // Check symptoms with proper error handling
        if (this.medicalData.symptoms) {
            Object.keys(symptomKeywords).forEach(symptomKey => {
                const keywords = symptomKeywords[symptomKey];
                if (keywords.some(keyword => lowerMessage.includes(keyword))) {
                    const symptom = this.medicalData.symptoms[symptomKey];
                    if (symptom) {
                        relevantInfo.push({
                            type: 'symptom',
                            data: symptom,
                            key: symptomKey
                        });
                    }
                }
            });
        }
        
        // Analyze symptom combinations for better diagnosis
        if (relevantInfo.length > 1) {
            const symptoms = relevantInfo.filter(info => info.type === 'symptom').map(info => info.key);
            const combinedAnalysis = this.analyzeSymptomCombination(symptoms, lowerMessage);
            if (combinedAnalysis) {
                relevantInfo.unshift(combinedAnalysis);
            }
        }
        
        return relevantInfo.length > 0 ? relevantInfo : [];
    }
    
    // Analyze combinations of symptoms for better diagnosis
    analyzeSymptomCombination(symptoms, message) {
        const combinations = {
            // Fever + stomach pain = likely gastroenteritis or food poisoning
            'fever_stomach_pain': {
                symptoms: ['fever', 'stomach_pain'],
                likely_condition: 'gastroenteritis',
                confidence: 'high',
                description: 'fever and stomach pain together',
                suggestions: ['This combination often suggests gastroenteritis (stomach flu) or food poisoning', 'Stay hydrated with clear fluids', 'Rest and avoid solid foods initially', 'Monitor symptoms closely']
            },
            // Fever + headache + body aches = likely viral infection or flu
            'fever_headache_body_aches': {
                symptoms: ['fever', 'headache', 'body_aches'],
                likely_condition: 'viral_infection',
                confidence: 'high',
                description: 'fever, headache, and body aches',
                suggestions: ['This combination commonly indicates a viral infection like flu', 'Get plenty of rest', 'Stay well hydrated', 'Take fever reducers if needed', 'Avoid contact with others to prevent spread']
            },
            // Nausea + stomach pain = digestive issue
            'nausea_stomach_pain': {
                symptoms: ['nausea', 'stomach_pain'],
                likely_condition: 'digestive_issue',
                confidence: 'moderate',
                description: 'nausea and stomach pain',
                suggestions: ['This suggests a digestive issue', 'Try sipping clear fluids', 'Avoid solid foods temporarily', 'Rest in a comfortable position']
            }
        };
        
        // Check for matching combinations
        for (const [key, combo] of Object.entries(combinations)) {
            if (combo.symptoms.every(symptom => symptoms.includes(symptom))) {
                return {
                    type: 'combination',
                    data: {
                        name: `Symptom Analysis: ${combo.description}`,
                        analysis: combo.suggestions,
                        confidence: combo.confidence,
                        likely_condition: combo.likely_condition
                    },
                    key: key
                };
            }
        }
        
        return null;
    }
    
    // Identify pain location from natural language
    identifyPainLocation(message) {
        const painPatterns = {
            'head': ['head', 'headache', 'head pain'],
            'stomach': ['stomach', 'belly', 'tummy', 'abdominal'],
            'chest': ['chest', 'heart area'],
            'back': ['back', 'spine'],
            'throat': ['throat', 'neck'],
            'muscle': ['muscle', 'muscles']
        };
        
        for (const [location, patterns] of Object.entries(painPatterns)) {
            if (patterns.some(pattern => message.includes(pattern))) {
                return location;
            }
        }
        return null;
    }
    
    // Create enhanced AI prompt with comprehensive medical context
    createPrompt(userMessage, relevantInfo) {
        // Analyze conversation context
        const recentHistory = this.conversationHistory.slice(-4).join('\n');
        
        let prompt = `You are Dr. Priya, an expert AI health assistant with extensive medical knowledge. You are compassionate, professional, and provide specific, actionable health guidance.

IMPORTANT GUIDELINES:
- Provide specific, detailed medical information when relevant
- Be conversational and empathetic, not robotic
- Give practical advice and actionable steps
- Always mention when to seek professional help
- Use medical knowledge to give intelligent responses
- Address the user's specific concerns directly

CONVERSATION CONTEXT:
${recentHistory ? recentHistory : 'This is the start of our conversation.'}

CURRENT USER QUESTION: ${userMessage}

`;
        
        if (relevantInfo && relevantInfo.length > 0) {
            prompt += "RELEVANT MEDICAL KNOWLEDGE FROM DATABASE:\n";
            relevantInfo.forEach(info => {
                if (info.type === 'disease') {
                    const disease = info.data;
                    prompt += `
DISEASE: ${disease.name}
- Common Symptoms: ${disease.symptoms.join(', ')}
- Main Causes: ${disease.causes.join(', ')}
- Treatment Options: ${disease.treatment.join(', ')}
- Prevention: ${disease.prevention.join(', ')}
- Specialist to Consult: ${disease.specialist}
- Severity Level: ${disease.severity}
- Risk Factors: ${disease.risk_factors ? disease.risk_factors.join(', ') : 'Various factors'}

`;
                } else if (info.type === 'symptom') {
                    const symptom = info.data;
                    prompt += `
SYMPTOM INFORMATION: ${symptom.description}
- Possible Related Conditions: ${symptom.possible_diseases.join(', ')}
- Immediate Care Suggestions: ${symptom.immediate_care.join(', ')}
- When to Seek Help: ${symptom.when_to_seek_help || 'If symptoms persist or worsen'}

`;
                }
            });
            
            prompt += `\nUSE THIS MEDICAL KNOWLEDGE to provide a comprehensive, specific response. Don't just give generic advice - use the detailed information above to address their specific situation.`;
        }
        
        prompt += `

RESPONSE REQUIREMENTS:
1. Address their specific question/concern directly
2. Use the medical information provided to give detailed, helpful guidance
3. Provide practical next steps they can take
4. Be warm and conversational (avoid robotic responses)
5. Include appropriate warnings about seeking professional help
6. If emergency symptoms, prioritize immediate medical attention
7. Make your response feel personal and intelligent, not generic

Respond as Dr. Priya would - knowledgeable, caring, and specific to their situation.`;
        
        return prompt;
    }
    
    // Call Gemini API
    async callGeminiAPI(prompt) {
        if (this.apiKey === 'AIzaSyBcQBXJiUTTLPL-MApXDXQpXR43U1Kf8js') {
            throw new Error('Please configure your Gemini API key in the chatbot code');
        }
        
        const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.9,
                    maxOutputTokens: 1000
                }
            })
        });
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Invalid API response');
        }
    }
    
    // Generate intelligent fallback response without AI
    generateFallbackResponse(userMessage, relevantInfo) {
        // Add to conversation history
        this.conversationHistory.push(userMessage);
        
        if (relevantInfo && relevantInfo.length > 0) {
            const info = relevantInfo[0];
            
            // Handle symptom combination analysis
            if (info.type === 'combination') {
                const analysis = info.data;
                
                let response = `I understand you're experiencing ${analysis.name.toLowerCase()}. Let me help you with this.\n\n`;
                
                response += `**My Assessment:**\n`;
                analysis.analysis.forEach(suggestion => {
                    response += `• ${suggestion}\n`;
                });
                
                response += `\n**What I Recommend:**\n`;
                response += `• Monitor your symptoms closely\n`;
                response += `• Keep track of any changes\n`;
                response += `• Stay hydrated and get rest\n`;
                
                if (analysis.confidence === 'high') {
                    response += `\n**When to Seek Medical Care:**\n`;
                    response += `• If symptoms worsen or don't improve in 24-48 hours\n`;
                    response += `• If you develop additional concerning symptoms\n`;
                    response += `• If you feel significantly worse\n`;
                } else {
                    response += `\n💡 **Note:** If you're concerned or symptoms persist, don't hesitate to consult with a healthcare professional.\n`;
                }
                
                response += `\n*I'm here if you have any questions or if your symptoms change. How are you feeling right now?*`;
                
                return response;
                
            } else if (info.type === 'disease') {
                const disease = info.data;
                
                // Create warm, personalized response
                let response = `I understand you're asking about **${disease.name}**. Let me share some helpful information with you.\n\n`;
                
                response += `**What to Look For:**\n`;
                response += `The most common signs include:\n`;
                disease.symptoms.slice(0, 5).forEach(symptom => {
                    response += `• ${symptom}\n`;
                });
                
                response += `\n**What Typically Causes This:**\n`;
                disease.causes.slice(0, 3).forEach(cause => {
                    response += `• ${cause}\n`;
                });
                
                response += `\n**How It's Usually Treated:**\n`;
                disease.treatment.slice(0, 4).forEach(treatment => {
                    response += `• ${treatment}\n`;
                });
                
                response += `\n**How to Help Prevent It:**\n`;
                disease.prevention.slice(0, 3).forEach(prevention => {
                    response += `• ${prevention}\n`;
                });
                
                if (disease.severity === 'emergency') {
                    response += `\n🚨 **Important:** This can be a medical emergency! Please seek immediate medical attention or call emergency services right away.`;
                } else if (disease.severity === 'severe') {
                    response += `\n⚠️ **My Recommendation:** This condition needs medical attention. I'd suggest seeing a ${disease.specialist} soon for proper care.`;
                } else {
                    response += `\n💡 **Next Steps:** For proper diagnosis and treatment, consider consulting with a ${disease.specialist}. They can provide personalized care for your situation.`;
                }
                
                response += `\n\n*Is there anything specific about this condition you'd like to know more about? I'm here to help explain anything that concerns you.*`;
                
                return response;
                
            } else if (info.type === 'symptom') {
                const symptom = info.data;
                
                let response = `I understand you're dealing with ${symptom.description.toLowerCase()}. That can be really uncomfortable, and I'm here to help.\n\n`;
                
                response += `**What This Could Be:**\n`;
                response += `Based on this symptom, it might be related to:\n`;
                symptom.possible_diseases.slice(0, 4).forEach(disease => {
                    response += `• ${disease}\n`;
                });
                
                response += `\n**What You Can Try Right Now:**\n`;
                symptom.immediate_care.forEach(care => {
                    response += `• ${care}\n`;
                });
                
                response += `\n**When You Should See a Doctor:**\n`;
                response += `• ${symptom.when_to_seek_help}\n`;
                response += `• If you're worried or the symptoms get worse\n`;
                response += `• If you develop other concerning symptoms\n`;
                
                response += `\n*How long have you been experiencing this? Are there any other symptoms I should know about?*`;
                
                return response;
            }
        }
        
        // Smart contextual responses based on message content and time
        const lowerMessage = userMessage.toLowerCase();
        
        // Natural greeting responses with time awareness
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('good morning') || lowerMessage.includes('good afternoon') || lowerMessage.includes('good evening')) {
            const hour = new Date().getHours();
            let greeting = '';
            if (hour < 12) greeting = 'Good morning';
            else if (hour < 17) greeting = 'Good afternoon';
            else greeting = 'Good evening';
            
            return `${greeting}! I'm Dr. Priya, your AI health assistant. I hope you're doing well today. I'm here to help with any health questions or concerns you might have. What's on your mind?`;
        }
        
        if (lowerMessage.includes('thank')) {
            return `You're welcome! I'm glad I could help. If you have any other health questions or concerns, feel free to ask. Take care of yourself! 😊`;
        }
        
        if (lowerMessage.includes('pain') || lowerMessage.includes('hurt') || lowerMessage.includes('ache') || lowerMessage.includes('aching')) {
            const painLocation = this.identifyPainLocation(lowerMessage);
            let response = `I'm sorry to hear you're in pain. That must be really uncomfortable for you. `;
            
            if (painLocation) {
                response += `It sounds like you're having ${painLocation} pain. `;
            }
            
            response += `Let me help you figure out what might help.\n\n`;
            
            response += `**For Some Relief Right Now:**\n`;
            response += `• Try to rest and get comfortable\n`;
            response += `• Apply ice or heat (whichever feels better to you)\n`;
            response += `• If appropriate, consider over-the-counter pain relief\n`;
            response += `• Stay hydrated\n\n`;
            
            response += `**Please See a Doctor If:**\n`;
            response += `• The pain is severe or getting worse\n`;
            response += `• It's been going on for several days\n`;
            response += `• You have other symptoms that worry you\n`;
            response += `• The pain is stopping you from doing normal activities\n\n`;
            
            response += `*Can you tell me more about your pain? Like where exactly it hurts and how long you've had it?*`;
            
            return response;
        }
        
        if (lowerMessage.includes('medicine') || lowerMessage.includes('medication') || lowerMessage.includes('drug')) {
            return `I can provide general information about medications, but **never** start, stop, or change medications without consulting your doctor first.

**Important medication safety tips:**
• Always follow your doctor's instructions
• Take medications as prescribed
• Don't share medications with others
• Check for drug interactions
• Report side effects to your doctor

**For specific medication questions:**
• Consult your doctor or pharmacist
• Read medication labels carefully
• Keep an updated list of all medications

What specific medication information can I help clarify for you?`;
        }
        
        // Handle common expressions of not feeling well
        if (lowerMessage.includes('not feeling well') || lowerMessage.includes('feeling sick') || lowerMessage.includes('dont feel good') || lowerMessage.includes('feeling unwell')) {
            return `I'm sorry to hear you're not feeling well. That's never fun, and I want to help you figure out what might be going on.

**Let's start with the basics:**
Can you tell me what specific symptoms you're experiencing? For example:
• Do you have a fever or feel feverish?
• Any nausea or stomach discomfort?
• Headache or body aches?
• Fatigue or unusual tiredness?

**In the meantime:**
• Try to rest and stay comfortable
• Keep yourself hydrated with water or clear fluids
• Monitor how you're feeling

*The more you can tell me about how you're feeling, the better I can help guide you. What seems to be bothering you the most right now?*`;
        }
        
        // Handle general wellness questions
        if (lowerMessage.includes('how to stay healthy') || lowerMessage.includes('wellness') || lowerMessage.includes('healthy lifestyle')) {
            return `That's a great question! Taking care of your health is so important. Here are some key things that can make a big difference:

**Daily Habits That Matter:**
• Get 7-9 hours of quality sleep
• Stay hydrated throughout the day
• Eat a balanced diet with plenty of fruits and vegetables
• Move your body regularly - even a daily walk helps!
• Manage stress through relaxation or activities you enjoy

**Preventive Care:**
• Regular check-ups with your doctor
• Stay up to date with vaccinations
• Don't ignore symptoms that concern you

**Mental Health:**
• Stay connected with friends and family
• Take time for activities you enjoy
• Practice mindfulness or meditation

*Is there a specific area of health and wellness you'd like to focus on? I'm here to help with more detailed advice!*`;
        }
        
        // Default intelligent response
        return `Thank you for reaching out! I'm Dr. Priya, and I'm here to help with any health questions or concerns you have.

**I'm great at helping with:**
• Understanding symptoms and what they might mean
• Information about medical conditions
• Guidance on when to seek medical care
• Health and wellness tips

**For urgent medical issues:**
• Contact your doctor right away
• Call emergency services if it's an emergency
• Visit an urgent care center or hospital

*What's on your mind today? Feel free to describe any symptoms you're having or ask me about any health topic. I'm here to listen and help!* 🩺`;
    }
    
    // Enhanced intelligent chat function
    async chat(userMessage) {
        if (this.isProcessing) {
            return {
                success: false,
                message: "Please wait for the previous response to complete."
            };
        }
        
        this.isProcessing = true;
        
        try {
            // Add user message to conversation history
            this.conversationHistory.push(`User: ${userMessage}`);
            
            // Check for emergency first
            if (this.isEmergency(userMessage)) {
                this.isProcessing = false;
                const emergencyResponse = "🚨 This sounds like a medical emergency. Please call emergency services immediately (911 in US, 102/108 in India) or go to the nearest emergency room. Don't wait for online advice in emergency situations.";
                this.conversationHistory.push(`Assistant: ${emergencyResponse}`);
                return {
                    success: true,
                    message: emergencyResponse,
                    isEmergency: true
                };
            }
            
            // Find relevant medical info with enhanced matching
            const relevantInfo = this.findRelevantInfo(userMessage);
            console.log('Found relevant info:', relevantInfo);
            
            let response;
            
            // Try AI first if available and relevant info found
            if (this.hasApiKey && relevantInfo.length > 0) {
                try {
                    const prompt = this.createPrompt(userMessage, relevantInfo);
                    const aiResponse = await this.callGeminiAPI(prompt);
                    if (aiResponse && aiResponse.length > 50) {
                        response = aiResponse;
                        console.log('Using AI response with relevant medical context');
                    } else {
                        throw new Error('AI response too short or empty');
                    }
                } catch (apiError) {
                    console.warn('AI API failed, using enhanced fallback:', apiError.message);
                    response = this.generateFallbackResponse(userMessage, relevantInfo);
                }
            } else {
                // Use enhanced fallback response with medical knowledge
                response = this.generateFallbackResponse(userMessage, relevantInfo);
                console.log('Using enhanced fallback response with medical context');
            }
            
            // Add response to conversation history
            this.conversationHistory.push(`Assistant: ${response}`);
            
            this.isProcessing = false;
            return {
                success: true,
                message: response,
                hasRelevantInfo: relevantInfo.length > 0,
                usedAI: this.hasApiKey && relevantInfo.length > 0
            };
            
        } catch (error) {
            this.isProcessing = false;
            console.error('Chat error:', error);
            const errorResponse = "I apologize, but I'm experiencing technical difficulties. Let me try to help you anyway - could you please rephrase your health question? I'm here to assist with medical information and guidance.";
            this.conversationHistory.push(`Assistant: ${errorResponse}`);
            return {
                success: false,
                message: errorResponse
            };
        }
    }
}

// Make available globally
window.SimpleHealthChatbot = SimpleHealthChatbot;