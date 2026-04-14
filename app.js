const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const voiceBtn = document.getElementById('voice-btn');

// Start the application after load
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        addBotMessage("Welcome to Care Pocket! I am your offline healthcare assistant. What symptoms are you experiencing today? (e.g. 'I have a high fever' or 'my chest hurts')");
    }, 600);
});

function addBotMessage(text, payload = null) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message bot-message';
    
    let contentHtml = `<div class="message-content">`;
    
    if (payload) {
        // Handle diagnostic payload
        let badgeClass = 'severity-mild';
        let iconClass = 'fa-circle-check';
        
        if (payload.severity.toLowerCase() === 'moderate') {
            badgeClass = 'severity-moderate';
            iconClass = 'fa-triangle-exclamation';
        }
        if (payload.severity.toLowerCase() === 'emergency' || payload.severity.toLowerCase() === 'severe') {
            badgeClass = 'severity-emergency';
            iconClass = 'fa-truck-medical';
        }
        
        const isTe = payload.detectedTelugu;
        const sevText = isTe && payload.severity_te ? payload.severity_te : payload.severity;
        const catText = isTe && payload.category_te ? payload.category_te : payload.category;
        const advText = isTe && payload.advice_te ? payload.advice_te : payload.advice;
        const precList = isTe && payload.precautions_te ? payload.precautions_te : payload.precautions;

        contentHtml += `<div class="severity-badge ${badgeClass}"><i class="fa-solid ${iconClass}"></i> ${sevText}</div>`;
        if (payload.category) {
            contentHtml += `<span style="font-size: 0.75rem; color: var(--accent-primary); margin-left: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">[ ${catText} ]</span>`;
        }
        contentHtml += `<p style="margin-bottom: 12px; margin-top: 6px;"><strong>${isTe ? 'సలహా (Advice):' : 'Advice / First-Aid:'}</strong><br/>${advText}</p>`;
        
        if (precList && precList.length > 0) {
            contentHtml += `<div style="margin-bottom: 12px; font-size: 0.9rem; background: rgba(255,255,255,0.05); padding: 12px; border-radius: 8px; border-left: 3px solid var(--accent-primary);">`;
            contentHtml += `<strong style="color: var(--accent-primary);"><i class="fa-solid fa-list-check"></i> ${isTe ? 'జాగ్రత్తలు (Precautions):' : 'Necessary Precautions:'}</strong>`;
            contentHtml += `<ul style="margin-top: 8px; padding-left: 22px; color: var(--text-primary); line-height: 1.4;">`;
            precList.forEach(item => {
                contentHtml += `<li style="margin-bottom: 6px;">${item}</li>`;
            });
            contentHtml += `</ul></div>`;
        }

        const medsList = isTe && payload.medications_te ? payload.medications_te : payload.medications;
        if (medsList && medsList.length > 0) {
            contentHtml += `<div style="margin-bottom: 12px; font-size: 0.9rem; background: rgba(16, 185, 129, 0.08); padding: 12px; border-radius: 8px; border-left: 3px solid #10b981;">`;
            contentHtml += `<strong style="color: #10b981;"><i class="fa-solid fa-pills"></i> ${isTe ? 'ప్రాథమిక మందులు (Basic Medicines):' : 'Basic OTC Medicines:'}</strong>`;
            contentHtml += `<ul style="margin-top: 8px; padding-left: 22px; color: var(--text-primary); line-height: 1.4;">`;
            medsList.forEach(item => {
                contentHtml += `<li style="margin-bottom: 6px;">${item}</li>`;
            });
            contentHtml += `</ul></div>`;
        }

        const therapyList = isTe && payload.therapy_te ? payload.therapy_te : payload.therapy;
        if (therapyList && therapyList.length > 0) {
            contentHtml += `<div style="margin-bottom: 12px; font-size: 0.9rem; background: rgba(139, 92, 246, 0.08); padding: 12px; border-radius: 8px; border-left: 3px solid #8b5cf6;">`;
            contentHtml += `<strong style="color: #8b5cf6;"><i class="fa-solid fa-person-walking"></i> ${isTe ? 'చిన్న వ్యాయామాలు (Simple Exercises):' : 'Simple Exercises:'}</strong>`;
            contentHtml += `<ul style="margin-top: 8px; padding-left: 22px; color: var(--text-primary); line-height: 1.4;">`;
            therapyList.forEach(item => {
                contentHtml += `<li style="margin-bottom: 6px;">${item}</li>`;
            });
            contentHtml += `</ul></div>`;
        }

        if (payload.emergency) {
            contentHtml += `<p style="color: var(--emergency-color); font-weight: 600; display: flex; align-items: center; gap: 8px;">
                            <i class="fa-solid fa-bell fa-shake"></i> ${isTe ? 'వెంటనే వైద్య సహాయం పొందండి!' : 'SEEK IMMEDIATE MEDICAL HELP.'}</p>`;
        }
        contentHtml += `<div class="disclaimer"><i class="fa-solid fa-circle-info"></i> ${isTe ? 'గమనిక: ఈ సూచనలు కచ్చితమైన డాక్టర్ సలహాకు ప్రత్యామ్నాయం కావు.' : 'Note: This automated guidance is not a substitute for a professional medical diagnosis.'}</div>`;
    } else {
        // Plain text message
        contentHtml += `<p>${text}</p>`;
    }
    
    contentHtml += `</div>`;
    msgDiv.innerHTML = contentHtml;
    
    chatBox.appendChild(msgDiv);
    scrollToBottom();
}

function addUserMessage(text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message user-message';
    msgDiv.innerHTML = `<div class="message-content"><p>${text}</p></div>`;
    chatBox.appendChild(msgDiv);
    scrollToBottom();
}

function scrollToBottom() {
    chatBox.scrollTo({
        top: chatBox.scrollHeight,
        behavior: 'smooth'
    });
}

function showTypingIndicator() {
    const id = 'typing-' + Date.now();
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message bot-message';
    msgDiv.id = id;
    msgDiv.innerHTML = `
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    chatBox.appendChild(msgDiv);
    scrollToBottom();
    return id;
}

function removeTypingIndicator(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
}

// Logic: Core Symptom Analysis (Phase 4 Logic implementation)
function analyzeSymptoms(text) {
    text = text.toLowerCase();
    
    let detectedConditions = [];
    
    let isTeluguFlow = false;
    const transliteratedTe = ["jvaram", "jaram", "thala noppi", "neerasam", "alasata", "ollu noppulu", "chali", "vanuku", "daggu", "jalubu", "gonthu noppi", "shvasa ibbandi", "oopiri adatam ledu", "chathi noppi", "gunde noppi", "chathi baruvu", "gunde dada", "gunde noppi chemata", "kadupu noppi", "virechanalu", "vanthulu", "gas trouble", "kadupulo manta", "kadupu noppi ravadam", "daddurlu", "kallu errabadi", "nalla machalu", "durada", "allergy", "gaayam", "tegindi", "kaalindi", "vaapu", "raktham", "blood ravadam", "yekkuva raktham", "benuku", "emuka virigindi", "kandaraala noppi", "keella noppi", "bhari vaapu", "kanti manta", "chevi noppi", "kaalu noppi", "cheyi bigusuku", "thimmiri", "thala thiragadam", "kallu thirigi", "fits ravadam", "spruha ledu"];
    
    // Check text against each symptom keyword list
    for (const [condition, keywords] of Object.entries(medicalDatabase.keywords)) {
        for (const kw of keywords) {
            if (text.includes(kw.toLowerCase())) {
                let conditionData = JSON.parse(JSON.stringify(medicalDatabase.symptoms[condition]));
                
                // Detect Telugu script or predefined transliterated words
                if (/[\u0C00-\u0C7F]/.test(text) || transliteratedTe.includes(kw.toLowerCase())) {
                    isTeluguFlow = true;
                }
                
                conditionData.detectedTelugu = isTeluguFlow;
                detectedConditions.push(conditionData);
                break; 
            }
        }
    }
    
    if (detectedConditions.length === 0) return null;
    
    // Priority Resolution logic
    const severityMap = { "Mild": 1, "Moderate": 2, "Severe": 3, "Emergency": 4 };
    
    // Sort array descending based on severity
    detectedConditions.sort((a, b) => severityMap[b.severity] - severityMap[a.severity]);
    
    return detectedConditions[0]; // Return the most severe condition found
}

function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;
    
    addUserMessage(text);
    userInput.value = '';
    
    const typingId = showTypingIndicator();
    
    // Simulate thinking/processing time to feel natural
    setTimeout(() => {
        removeTypingIndicator(typingId);
        
        const result = analyzeSymptoms(text);
        
        if (result) {
            addBotMessage("", result);
        } else {
            addBotMessage("I couldn't identify specific symptoms from your message. Could you try describing them slightly differently? For example, specify 'fever', 'headache', 'chest pain', or 'bleeding'.");
        }
    }, 1200); 
}

sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
});

// Voice Input Functionality (Basic Web Speech API Integration - Phase 5 mapping)
voiceBtn.addEventListener('click', () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
         alert("Speech recognition is not supported in this browser. Try Chrome or Edge!");
         return;
    }
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    
    voiceBtn.style.color = 'var(--emergency-color)';
    voiceBtn.style.background = 'rgba(239, 68, 68, 0.1)';
    voiceBtn.innerHTML = '<i class="fa-solid fa-microphone-lines fa-beat"></i>';
    
    recognition.onresult = function(event) {
        const speechResult = event.results[0][0].transcript;
        userInput.value = speechResult;
        handleSend();
        resetVoiceBtn();
    };
    
    recognition.onerror = function(event) {
        console.error("Speech recognition error", event.error);
        if(event.error !== 'no-speech') alert("Microphone error: " + event.error);
        resetVoiceBtn();
    };
    
    recognition.onend = function() {
        resetVoiceBtn();
    };
    
    recognition.start();
});

function resetVoiceBtn() {
    voiceBtn.style.color = '';
    voiceBtn.style.background = '';
    voiceBtn.innerHTML = '<i class="fa-solid fa-microphone"></i>';
}

// ------------------------------------------------------------------
// Offline Image Processing (Phase 5 - Size/Redness Heuristic AI)
// ------------------------------------------------------------------
const cameraBtn = document.getElementById('camera-btn');
const cameraInput = document.getElementById('camera-input');

if (cameraBtn && cameraInput) {
    cameraBtn.addEventListener('click', () => {
        cameraInput.click();
    });

    cameraInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            handleImageUpload(file);
        }
    });
}

function handleImageUpload(file) {
    const reader = new FileReader();
    reader.onload = function(event) {
        // Render image in chat
        const imgDisplay = `<div style="margin-top: 5px;"><img src="${event.target.result}" style="max-width: 100%; border-radius: 12px; border: 2px solid rgba(255,255,255,0.1);"></div>
                            <p style="margin-top: 8px; font-size: 0.8rem; opacity: 0.8;"><i class="fa-solid fa-microchip"></i> Analyzing image pixels offline...</p>`;
        
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message user-message';
        msgDiv.innerHTML = `<div class="message-content">${imgDisplay}</div>`;
        chatBox.appendChild(msgDiv);
        scrollToBottom();
        
        const typingId = showTypingIndicator();
        
        // Load image data via Canvas
        const image = new Image();
        image.onload = function() {
            setTimeout(() => {
                analyzeImagePixels(image, typingId);
            }, 1800); // Simulate processing time for UX
        }
        image.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

function analyzeImagePixels(image, typingId) {
    removeTypingIndicator(typingId);
    
    // Create an off-screen canvas to extract pixel data
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Resize down for faster processing and generalized heuristic
    canvas.width = 150;
    canvas.height = 150;
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    let redPixelCount = 0;
    let whitePixelCount = 0;
    let darkPixelCount = 0;
    const totalPixels = canvas.width * canvas.height;
    
    // Scan every pixel
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Heuristic Algorithm for detecting "Blood/Redness"
        // Target: pixels where Red is dominant over Green and Blue, and brightness is moderate
        if (r > 80 && r > g * 1.4 && r > b * 1.4) {
            redPixelCount++;
        }
        
        // Heuristic for "White of the Eye" (Sclera)
        if (r > 200 && g > 200 && b > 200 && Math.abs(r-g) < 20 && Math.abs(g-b) < 20) {
            whitePixelCount++;
        }
        
        // Heuristic for "Pupil" (very dark)
        if (r < 50 && g < 50 && b < 50) {
            darkPixelCount++;
        }
    }
    
    // Calculate percentage size of the regions relative to the frame
    const rednessPercentage = (redPixelCount / totalPixels) * 100;
    const whitePercentage = (whitePixelCount / totalPixels) * 100;
    const darkPercentage = (darkPixelCount / totalPixels) * 100;
    
    let resultPayload = null;
    let fallbackText = "I have analyzed the image but couldn't detect significant signs of severe redness, open cuts, or bleeding. If you are feeling unwell, please describe your symptoms manually.";
    
    // Eye detection heuristic (has some white part, some dark part, and some redness)
    const isEye = whitePercentage > 1.5 && darkPercentage > 0.5 && rednessPercentage > 0.1;
    
    // Decision Tree logic based on Size of Area (Redness) and Features
    if (isEye) {
        // Red eye detected
        let eyeData = JSON.parse(JSON.stringify(medicalDatabase.symptoms["redness of eyes"]));
        eyeData.advice = `Eye detected with redness (${rednessPercentage.toFixed(1)}%). ` + eyeData.advice;
        resultPayload = eyeData;
    } else if (rednessPercentage > 15) {
        // Massive redness - Large wound / heavy bleeding
        let bleedingData = JSON.parse(JSON.stringify(medicalDatabase.symptoms["heavy bleeding"]));
        bleedingData.advice = `Based on the size analysis (${rednessPercentage.toFixed(1)}% severe redness area), this suggests heavy bleeding or a large open wound. ` + bleedingData.advice;
        resultPayload = bleedingData;
    } else if (rednessPercentage > 4) {
        // Moderate - Burn or Moderate Cut
        let cutData = JSON.parse(JSON.stringify(medicalDatabase.symptoms["cut"]));
        cutData.advice = `Moderate localized redness detected (${rednessPercentage.toFixed(1)}% area), likely a cut or burn. ` + cutData.advice;
        resultPayload = cutData;
    } else if (rednessPercentage > 0.5) {
        // Mild - minor scratch, rash
        let rashData = JSON.parse(JSON.stringify(medicalDatabase.symptoms["rashes"]));
        rashData.advice = `Minor redness detected (${rednessPercentage.toFixed(1)}% area). This appears to be a minor scratch or skin irritation. ` + rashData.advice;
        resultPayload = rashData;
    }
    
    if (resultPayload) {
        addBotMessage("Image Analysis Complete:", resultPayload);
    } else {
        addBotMessage(fallbackText);
    }
    
    // Reset file input
    cameraInput.value = '';
}
