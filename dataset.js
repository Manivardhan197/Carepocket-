const medicalDatabase = {
  symptoms: {
    // 1. General Symptoms
    "fever": { 
      category: "General", category_te: "సాధారణ లక్షణాలు",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Drink fluids, take rest, monitor temperature, and try eating light food.",
      advice_te: "ఎక్కువగా నీరు త్రాగండి, విశ్రాంతి తీసుకోండి, మీ ఉష్ణోగ్రతను గమనించండి మరియు తేలికపాటి ఆహారం మాత్రమే తీసుకోండి.",
      medications: ["Paracetamol (e.g. Dolo 650, Crocin)"],
      medications_te: ["పారాసెటమాల్ (డోలో 650, క్రోసిన్ టాబ్లెట్)"],
      emergency: false 
    },
    "headache": { 
      category: "General", category_te: "సాధారణ లక్షణాలు",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Drink fluids, take rest in a quiet place, and avoid bright screens.",
      advice_te: "ద్రవాలు ఎక్కువగా త్రాగండి, నిశ్శబ్ద ప్రదేశంలో విశ్రాంతి తీసుకోండి మరియు స్క్రీన్ చూడటం నివారించండి.",
      medications: ["Ibuprofen", "Saridon (only if severe)", "Aspirin"],
      medications_te: ["ఇబూప్రోఫెన్ (Ibuprofen)", "సారిడాన్ (ఎక్కువ నొప్పికి)", "ఆస్పిరిన్ (Aspirin)"],
      therapy: ["Close your eyes, breathe, and massage the temples gently in a circular motion"],
      therapy_te: ["కళ్లు మూసుకుని తల రెండు వైపులా సున్నితంగా మసాజ్ చేసుకోండి (గుండ్రంగా తిప్పండి)"],
      emergency: false 
    },
    "fatigue": { 
      category: "General", category_te: "సాధారణ లక్షణాలు",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Ensure you are drinking enough fluids and get adequate rest.",
      advice_te: "తగినంత విశ్రాంతి తీసుకోండి మరియు ఆరోగ్యకరమైన ఆహారం తీసుకోండి.",
      medications: ["Multivitamin supplements", "ORS powder mix (for energy)"],
      medications_te: ["మల్టీవిటమిన్ టాబ్లెట్స్ (Multivitamin)", "ఉప్పు చక్కెర ద్రావణం లేదా ORS"],
      emergency: false 
    },
    "body pain": { 
      category: "General", category_te: "సాధారణ లక్షణాలు",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Take rest, apply mild heat if comfortable, and monitor your symptoms.",
      advice_te: "పూర్తిగా విశ్రాంతి తీసుకోండి మరియు నొప్పి ఉన్నచోట కొద్దిగా వేడినీళ్ల కాపడం పెట్టండి.",
      medications: ["Ibuprofen", "Acetaminophen"],
      medications_te: ["ఇబూప్రోఫెన్ (Ibuprofen)", "పారాసెటమాల్ (Paracetamol)"],
      therapy: ["Very gentle and slow full-body stretching"],
      therapy_te: ["కొద్దిగా, నెమ్మదిగా ఒళ్ళు వంచే చిన్న వ్యాయామాలు చేయండి"],
      emergency: false 
    },
    "chills": { 
      category: "General", category_te: "సాధారణ లక్షణాలు",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Keep warm, drink warm fluids, and rest.",
      advice_te: "మిమ్మల్ని మీరు వెచ్చగా ఉంచుకోండి, వేడి ద్రవాలు త్రాగండి.",
      medications: ["Paracetamol (if chills are caused by a fever)"],
      medications_te: ["జ్వరంతో చలి వస్తే, పారాసెటమాల్ వేసుకోండి"],
      emergency: false 
    },
    
    // 2. Respiratory Issues
    "cough": { 
      category: "Respiratory Issues", category_te: "శ్వాసకోశ సమస్యలు",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Drink warm fluids and rest.", advice_te: "వేడి ద్రవాలు త్రాగండి మరియు విశ్రాంతి తీసుకోండి.",
      precautions: ["Do steam inhalation", "Consume warm fluids (like honey/ginger water)", "Strictly avoid cold exposure and AC"],
      precautions_te: ["వేడి నీటి ఆవిరి పట్టండి", "వేడి ద్రవాలు త్రాగండి (అల్లం / తేనె నీరు)", "చల్లటి వాతావరణం మరియు AC కి దూరంగా ఉండండి"],
      medications: ["Cough Syrup (e.g. Benadryl, Honitus)", "Throat Lozenges (Vicks, Strepsils)"],
      medications_te: ["దగ్గు సిరప్ (Benadryl, Honitus)", "విక్స్ ద్రవాలు, బిళ్ళలు (Strepsils)"],
      emergency: false 
    },
    "cold": { 
      category: "Respiratory Issues", category_te: "శ్వాసకోశ సమస్యలు",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Take plenty of rest.", advice_te: "బాగా విశ్రాంతి తీసుకోండి.",
      precautions: ["Do steam inhalation twice a day", "Drink warm fluids", "Avoid cold exposure", "Keep yourself warm"],
      precautions_te: ["రోజుకు రెండుసార్లు వేడి నీటి ఆవిరి పట్టండి", "చల్లటి గాలి తగలకుండా చూసుకోండి", "మిమ్మల్ని మీరు వెచ్చగా ఉంచుకోండి"],
      medications: ["Cetirizine (for runny nose)", "Vicks Action 500", "Paracetamol"],
      medications_te: ["సెటిరిజైన్ టాబ్లెట్ (Cetirizine)", "విక్స్ యాక్షన్ 500", "పారాసెటమాల్"],
      emergency: false 
    },
    "sore throat": { 
      category: "Respiratory Issues", category_te: "శ్వాసకోశ సమస్యలు",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Rest your voice.", advice_te: "మాట్లాడటం తగ్గించండి.",
      precautions: ["Gargle with warm salt water repeatedly", "Drink warm soothing fluids", "Avoid cold items like ice cream or cold water"],
      precautions_te: ["మళ్లీ మళ్లీ గోరువెచ్చని ఉప్పు నీటితో పుక్కిలించండి", "ఐస్ క్రీమ్ లేదా చల్లని నీరు వంటివి మానుకోండి"],
      medications: ["Throat Lozenges (Strepsils)", "Betadine Gargle solution"],
      medications_te: ["స్ట్రెప్సిల్స్ (Strepsils)", "పుక్కిలించడానికి బెటాడిన్ డ్రాప్స్"],
      therapy: ["Gently massage the throat area externally", "Neck rotations to relieve stress"],
      therapy_te: ["మెడ బయట రెండు వైపులా మెల్లగా మసాజ్ చేయండి", "మెడ సున్నితంగా తిప్పండి"],
      emergency: false 
    },
    "breathing difficulty": { 
      category: "Respiratory Issues", category_te: "శ్వాసకోశ సమస్యలు",
      severity: "Emergency", severity_te: "అత్యవసరం (EMERGENCY)",
      advice: "URGENT MEDICAL INTERVENTION REQUIRED.", advice_te: "వెంటనే డాక్టర్ సహాయం అవసరం.",
      precautions: ["Call emergency services IMMEDIATELY", "Make the person sit completely upright (do not let them lie flat)", "Loosen tight clothing around the neck or chest", "Ensure open windows for fresh air ventilation", "Help them use their inhaler if they are asthmatic"],
      precautions_te: ["వెంటనే అంబులెన్స్ కు కాల్ చేయండి", "వ్యక్తిని పూర్తిగా నిటారుగా కూర్చోబెట్టండి (పడుకోనివ్వద్దు)", "మెడ లేదా ఛాతీ దగ్గర బట్టలను వదులు చేయండి", "కిటికీలు తెరవండి", "ఆస్తమా ఉంటే వాళ్ళ ఇన్హేలర్ వాడేలా సాయం చేయండి"],
      emergency: true 
    },
    
    // 3. Cardiac
    "chest pain": { 
      category: "Cardiac (Heart)", category_te: "గుండె (Cardiac)",
      severity: "Emergency", severity_te: "అత్యవసరం (EMERGENCY)",
      advice: "Seek medical help right away.", advice_te: "వెంటనే వైద్య సహాయం పొందండి.",
      precautions: ["Sit calmly in a comfortable position", "Do NOT walk, climb stairs, or exert yourself", "Loosen tight clothing", "Take an aspirin if you are not allergic", "Call an ambulance IMMEDIATELY"],
      precautions_te: ["సురక్షితమైన ప్రదేశంలో ప్రశాంతంగా కూర్చోండి", "నడవడం లేదా మెట్లు ఎక్కడం చేయకండి", "దుస్తులను వదులు చేయండి", "వెంటనే అంబులెన్స్ కు కాల్ చేయండి"],
      emergency: true 
    },
    "chest tightness": { 
      category: "Cardiac (Heart)", category_te: "గుండె (Cardiac)",
      severity: "Emergency", severity_te: "అత్యవసరం (EMERGENCY)",
      advice: "Monitor closely and seek medical care.", advice_te: "జాగ్రత్తగా గమనించి వైద్యుడిని సంప్రదించండి.",
      precautions: ["Sit down calmly and rest", "Take slow, deep breaths", "Avoid all physical movement", "Call an ambulance immediately if the tightness does not go away"],
      precautions_te: ["ప్రశాంతంగా కూర్చుని విశ్రాంతి తీసుకోండి", "నెమ్మదిగా గాలి పీల్చండి", "నడవకండి (ఎటువంటి శారీరక శ్రమ వద్దు)"],
      emergency: true 
    },
    "palpitations": { 
      category: "Cardiac (Heart)", category_te: "గుండె (Cardiac)",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Monitor your heart rate.", advice_te: "మీ గుండె వేగాన్ని గమనించండి.",
      precautions: ["Sit calmly and try to relax", "Breathe slowly and deeply", "Drink a glass of water", "Seek immediate medical help if it persists"],
      precautions_te: ["ప్రశాంతంగా కూర్చోండి", "గాలి నెమ్మదిగా, లోతుగా పీల్చండి", "ఒక గ్లాసు నీరు త్రాగండి"],
      emergency: false 
    },
    "chest pain with sweating": { 
      category: "Cardiac (Heart)", category_te: "గుండె (Cardiac)",
      severity: "Emergency", severity_te: "అత్యవసరం (EMERGENCY)",
      advice: "URGENT CARDIAC EMERGENCY DETECTED.", advice_te: "తీవ్రమైన గుండె పోటు లక్షణం.",
      precautions: ["CALL AN AMBULANCE IMMEDIATELY", "Sit on the floor with knees bent and head supported", "Do not move", "Chew an aspirin if available", "Prepare to start CPR if the person faints"],
      precautions_te: ["వెంటనే అంబులెన్స్‌కు కాల్ చేయండి", "పూర్తిగా కదలిక ఆపేసి నేల పైన కూర్చోండి", "స్పృహ కోల్పోతే CPR ప్రారంభించండి"],
      emergency: true 
    },

    // 4. Digestive
    "stomach pain": { 
      category: "Digestive (Internal)", category_te: "జీర్ణ (Digestive)",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Ensure you stay hydrated and rest.", advice_te: "నీరు ఎక్కువగా త్రాగండి.",
      precautions: ["Drink ORS immediately", "Strictly avoid spicy/oily foods", "Take complete rest", "Sip clear fluids slowly"],
      precautions_te: ["వెంటనే ORS (ఓఆర్ఎస్) నీటిని త్రాగండి", "మసాలా/నూనె ఆహారాన్ని మానుకోండి", "పూర్తి విశ్రాంతి తీసుకోండి"],
      medications: ["Meftal Spas (for pain)", "Digene (if due to gas/acidity)"],
      medications_te: ["మెఫ్టాల్ స్పాస్ (కడుపు నొప్పికి)", "డైజీన్ సిరప్ (గ్యాస్ కోసం)"],
      therapy: ["Knee-to-chest resting position on the floor to organically release gas"],
      therapy_te: ["గ్యాస్ పోవడానికి మీ మోకాళ్లను ఛాతీకి తాకించి నేలపై పడుకుని విశ్రాంతి తీసుకోండి"],
      emergency: false 
    },
    "diarrhea": { 
      category: "Digestive (Internal)", category_te: "జీర్ణ (Digestive)",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Focus heavily on preventing dehydration.", advice_te: "శరీరంలో నీరసపడి పోకుండా చూసుకోండి.",
      precautions: ["Drink ORS continuously", "Avoid spicy food, dairy, and caffeine", "Eat bland foods like bananas or rice"],
      precautions_te: ["ద్రవ నష్టాన్ని భర్తీ చేయడానికి ORS త్రాగుతూ ఉండండి", "మసాలా, పాలు మానుకోండి", "అరటిపండు లేదా అన్నం మాత్రమే తినండి"],
      medications: ["Loperamide (Imodium) - Consult a doctor first", "ORS Powder Mix (Crucial)"],
      medications_te: ["లోపెరమైడ్ (డాక్టర్ అడిగి వాడండి)", "ఓఆర్ఎస్ పౌడర్ (తప్పనిసరి)"],
      emergency: false 
    },
    "vomiting": { 
      category: "Digestive (Internal)", category_te: "జీర్ణ (Digestive)",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Let your stomach settle before eating.", advice_te: "తినే ముందు కడుపు శాంతించేలా చూడండి.",
      precautions: ["Sip small amounts of ORS or water slowly", "Strictly avoid spicy food", "Wait at least 30 minutes after vomiting before drinking liquids"],
      precautions_te: ["ORS కొంచెం కొంచెం నెమ్మదిగా త్రాగండి", "వాకైన 30 నిమిషాల వరకు ఏమీ త్రాగకండి"],
      medications: ["Ondansetron (Emeset)", "ORS Liquid"],
      medications_te: ["ఆన్‌డాన్సెట్రాన్ లేదా డోమ్‌స్టాల్ (వాంతులు ఆపడానికి)", "ORS (ఉప్పు, చక్కెర ద్రవం)"],
      emergency: false 
    },
    "acidity": { 
      category: "Digestive (Internal)", category_te: "జీర్ణ (Digestive)",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Neutralize stomach acid.", advice_te: "యాసిడ్ శాంతపరచండి.",
      precautions: ["Drink cold milk or cold water", "Avoid acidic foods", "Do NOT lie down completely flat"],
      precautions_te: ["చల్లని పాలు త్రాగండి", "నిటారుగా కూర్చోండి, పడుకోకండి"],
      medications: ["Pantoprazole (Pan 40)", "Gelusil or Digene syrup", "Eno powder"],
      medications_te: ["పాంటోప్రజోల్ (Pan 40) - పరగడుపున వాడాలి", "డైజీన్ లేదా ఈనో (Eno)"],
      therapy: ["Walk slowly and gently for 10-15 minutes after eating", "Stay upright to prevent acid reflux"],
      therapy_te: ["తిన్న తర్వాత 10 నిముషాలు నెమ్మదిగా నడవండి (కూర్చోకండి)"],
      emergency: false 
    },
    "cramps": { 
      category: "Digestive (Internal)", category_te: "జీర్ణ (Digestive)",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Soothe your digestive tract.", advice_te: "కడుపుకి విశ్రాంతి ఇవ్వండి.",
      precautions: ["Apply a warm compress to the stomach", "Drink ORS", "Take complete rest"],
      precautions_te: ["కడుపు చుట్టూ వేడి కాపడం పెట్టుకోండి", "ORS త్రాగండి"],
      medications: ["Meftal Spas", "Buscopan"],
      medications_te: ["మెఫ్టాల్ స్పాస్ (Meftal Spas)", "బస్కోపాన్ (Buscopan)"],
      therapy: ["Cat-Cow stretch on the floor", "Bring knees gently to your chest while lying down to relieve pelvic pressure", "Gentle, slow walking around the room"],
      therapy_te: ["నొప్పి ఉన్నప్పుడు మోకాళ్లను ఛాతీ వైపుకి లాగి పడుకోండి", "మెల్లగా ఇంట్లో నడవండి, స్ట్రెచ్ చేయండి"],
      emergency: false 
    },

    // 5. Skin
    "rashes": { 
      category: "Skin Issues", category_te: "చర్మ (Skin)",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Prevent infection and soothe the skin.", advice_te: "చర్మాన్ని శాంతపరచండి.",
      precautions: ["Keep the area clean and dry", "Strictly avoid scratching"],
      precautions_te: ["దద్దుర్లు ఉన్న చోట పొడిగా ఉంచండి", "అస్సలు గీకకండి"],
      medications: ["Cetirizine (Alerid) tablet", "Calamine Lotion (apply externally)"],
      medications_te: ["సెటిరిజైన్ (Cetirizine) టాబ్లెట్ పడుకునే ముందు", "కెలమైన్ లోషన్ (పైన రాయండి)"],
      emergency: false 
    },
    "redness of eyes": { 
      category: "Skin Issues (Eye)", category_te: "కన్ను / చర్మం",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Prevent irritation and infection.", advice_te: "మంటను నిరోధించండి.",
      precautions: ["Wash eyes gently with clean cold water", "Keep away from dirt and dust entirely", "Avoid touching or rubbing the eyes", "Avoid bright screens"],
      precautions_te: ["దుమ్ము/పొగకి దూరంగా ఉండండి", "కళ్లను శుభ్రమైన చల్లటి నీటితో కడుక్కోండి, చేతులతో అసలు తాకవద్దు", "స్క్రీన్లు (ఫోన్) చూడకండి"],
      medications: ["Refresh Tears (Lubricating eye drops)", "DO NOT use steroid/power drops without a prescription"],
      medications_te: ["సాధారణ ఐ-డ్రాప్స్ (Refresh Tears వాడవచ్చు)", "పవర్ మందులు డాక్టర్ చూసాకే వాడాలి"],
      emergency: false 
    },
    "black spots": { 
      category: "Skin Issues", category_te: "చర్మ (Skin)",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Monitor the skin changes.", advice_te: "మార్పులని గమనించండి.",
      precautions: ["Keep the area clean", "Do not scratch, peel, or rub the spots", "Consult a doctor if it spreads"],
      precautions_te: ["ఆ ప్రాంతాన్ని శుభ్రంగా ఉంచండి", "ఆ మచ్చలను పీకడం లేదా గీకడం చేయకండి"],
      emergency: false 
    },
    "itching": { 
      category: "Skin Issues", category_te: "చర్మ (Skin)",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Soothe the irritation.", advice_te: "దురదను తగ్గించండి.",
      precautions: ["Keep the area clean", "Strictly avoid scratching"],
      precautions_te: ["సబ్బుతో కడిగి శుభ్రం చేయండి", "గట్టిగా గోకవద్దు"],
      medications: ["Calamine lotion", "Aloe Vera gel (external cooling)"],
      medications_te: ["కెలమైన్ క్రీమ్, చల్లటి కలబంద రసం (Aloe Vera) రాసుకోండి"],
      emergency: false 
    },
    "allergies": { 
      category: "Skin Issues", category_te: "చర్మ (Skin)",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Prevent further allergic response.", advice_te: "అలెర్జీ ఎక్కువ కాకుండా చూడండి.",
      precautions: ["Identify and remove the triggering allergen immediately", "Keep the area clean"],
      precautions_te: ["అలర్జీకి కారణం వదిలేయండి", "ఆ ప్రాంతాన్నికడగండి, అస్సలు గీకకండి"],
      medications: ["Cetirizine (Alerid)"],
      medications_te: ["సెటిరిజైన్ (Cetirizine) టాబ్లెట్"],
      emergency: false 
    },

    // 6. Wounds
    "cut": { 
      category: "Wounds & Injuries", category_te: "గాయాలు",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Prevent infection and stop minor bleeding.", advice_te: "ఇన్ఫెక్షన్‌ ఆపండి.",
      precautions: ["Clean the wound gently with running water", "Apply an antiseptic solution", "Cover with a bandage"],
      precautions_te: ["గాయాన్ని కడగండి", "యాంటీసెప్టిక్ అప్లై చేసి బ్యాండేజ్ కట్టండి"],
      medications: ["Neosporin or Betadine ointment", "Paracetamol (for pain)"],
      medications_te: ["దెబ్బల క్రీమ్ (Betadine ఆయింట్మెంట్)", "నొప్పికి పారాసెటమాల్ టాబ్లెట్"],
      emergency: false 
    },
    "burn": { 
      category: "Wounds & Injuries", category_te: "గాయాలు",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Cool down the skin gently.", advice_te: "కాలిన చోట చల్లబరచండి.",
      precautions: ["Hold the burn under cool running water for 10 min", "Do NOT apply ice directly or use greasy ointments"],
      precautions_te: ["కాలిన గాయం మీద 10 నిమిషాలు చల్లటి నీరు పోయండి", "గాయంపై నేరుగా ఐస్ (మంచు ముక్క) పెట్టవద్దు"],
      medications: ["Burnol or Silverex ointment (external)", "Paracetamol (for stinging pain)"],
      medications_te: ["బర్నాల్ (Burnol / Silverex) కాళ్ళకి క్రీమ్", "పారాసెటమాల్"],
      emergency: false 
    },
    "swelling": { 
      category: "Wounds & Injuries", category_te: "గాయాలు",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Reduce inflammation.", advice_te: "వాపును తగ్గించండి.",
      precautions: ["Rest the affected area", "Apply an ice pack", "Keep the swollen area elevated"],
      precautions_te: ["వాపుపై ఐస్ కాపడం పెట్టండి", "వాపు ఉన్న భాగాన్ని గుండె కంటే ఎత్తులో (దిండు పైన) ఉంచండి"],
      medications: ["Ibuprofen (to reduce tissue inflammation)"],
      medications_te: ["బ్రూఫెన్ (Ibuprofen - వాపు తగ్గడానికి)"],
      emergency: false 
    },
    "bleeding": { 
      category: "Wounds & Injuries", category_te: "గాయాలు",
      severity: "Severe", severity_te: "తీవ్రం (Severe)",
      advice: "Stop the blood flow.", advice_te: "రక్తాన్ని అరికట్టండి.",
      precautions: ["Apply firm, direct pressure to the wound", "If bleeding does not stop after 10 minutes, seek help"],
      precautions_te: ["రక్తం వస్తున్న చోట గట్టిగా గుడ్డతో నొక్కి పట్టండి", "10 నిమిషాలకి ఆగకపోతే డాక్టరు వద్దకు వెళ్ళండి"],
      emergency: true 
    },
    "heavy bleeding": { 
      category: "Wounds & Injuries", category_te: "గాయాలు",
      severity: "Emergency", severity_te: "అత్యవసరం",
      advice: "CRITICAL BLOOD LOSS EMERGENCY.", advice_te: "ప్రమాదం.",
      precautions: ["APPLY HEAVY DIRECT PRESSURE immediately", "Do NOT remove soaked cloth, add another on top", "CALL AN AMBULANCE"],
      precautions_te: ["శుభ్రమైన క్లాత్‌తో గట్టిగా నొక్కి పట్టుకోండి", "వెంటనే 108 కు కాల్ చేయండి"],
      emergency: true 
    },
    
    // 7. Bones
    "sprain": { 
      category: "Bone & Muscle", category_te: "ఎముక & కండరాలు",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Treat the soft tissue injury.", advice_te: "నొప్పికి చికిత్స.",
      precautions: ["Rest the joint completely", "Apply an ice pack", "Compress with a bandage (crepe bandage)"],
      precautions_te: ["బెణికిన చోట రెస్ట్ ఇవ్వండి", "ఐస్ ప్యాక్ కాపడం, గట్టిగా క్రీప్ బ్యాండేజ్ కట్టండి"],
      medications: ["Volini or Moov Spray", "Ibuprofen / Diclofenac tablet (for swelling/pain)"],
      medications_te: ["వోలినీ లేదా మూవ్ స్ప్రే (Moov)", "బ్రూఫెన్ లేదా డైక్లోఫెనాక్ టాబ్లెట్"],
      therapy: ["Ankle or wrist slow circular motions (only once extreme pain reduces to prevent stiffness)", "Keep the limb elevated while resting"],
      therapy_te: ["బాగా నొప్పి తగ్గినప్పుడే మెల్లగా చేతులు లేదా కాళ్ళు గుండ్రంగా తిప్పి జాయింట్స్ ఫ్రీ చేయండి"],
      emergency: false 
    },
    "fracture": { 
      category: "Bone & Muscle", category_te: "ఎముక & కండరాలు",
      severity: "Emergency", severity_te: "అత్యవసరం",
      advice: "Prevent further bone damage.", advice_te: "నష్టం ఆపండి.",
      precautions: ["RESTRICT ALL MOVEMENT IMMEDIATELY", "Do not try to realign the bone", "Immobilize the injured area", "Seek immediate medical help"],
      precautions_te: ["నడవవద్దు/కదలవద్దు", "ఎముక బయటికి వస్తే తోయకండి, కర్రతో ఆధారమిచ్చి హాస్పిటల్ కి వెళ్ళండి"],
      emergency: true 
    },
    "muscle pain": { 
      category: "Bone & Muscle", category_te: "ఎముక & కండరాలు",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Alleviate the muscle tension.", advice_te: "కండరాలకు విశ్రాంతి.",
      precautions: ["Rest the muscular area completely", "Use an ice pack for immediate relief"],
      precautions_te: ["కండరానికి రెస్ట్ ఇవ్వండి", "ఐస్ కాపడం పెట్టండి"],
      medications: ["Diclofenac (Voveran tablet)", "Volini / Pain Relief Spray"],
      medications_te: ["వోవరన్ (Voveran) టాబ్లెట్", "కండరాల నొప్పుల స్ప్రే (Volini)"],
      therapy: ["Very gentle and very slow stretching of the focused muscle", "Mild heat therapy after 48 hours"],
      therapy_te: ["నొప్పి ఉన్న కండరాన్ని నెమ్మదిగా సాగదీయండి", "రెండు రోజుల తరువాత వేడి కాపడం ఉపయోగపడుతుంది"],
      emergency: false 
    },
    "joint pain": { 
      category: "Bone & Muscle", category_te: "ఎముక & కండరాలు",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Reduce joint inflammation.", advice_te: "కీళ్ల మీద భారం ఆపండి.",
      precautions: ["Take complete rest", "Apply an ice or warm pack", "Avoid walking on the affected joint"],
      precautions_te: ["పూర్తి విశ్రాంతి తీసుకోండి", "ఐస్ లేదా వేడినీళ్ల కాపడం పెట్టుకోండి"],
      medications: ["Ibuprofen", "Pain relief gel (Omnigel/Volini)"],
      medications_te: ["ఇబూప్రోఫెన్", "నొప్పి తగ్గించే ఆయింట్మెంట్ (Omnigel)"],
      therapy: ["Non-weight bearing gentle joint movements in the air", "Water exercises / light swimming if possible"],
      therapy_te: ["బరువు మోయకుండా గాలిలో కీళ్ళని నెమ్మదిగా కదిలించండి"],
      emergency: false 
    },
    "severe swelling": { 
      category: "Bone & Muscle", category_te: "ఎముక & కండరాలు",
      severity: "Emergency", severity_te: "అత్యవసరం",
      advice: "POSSIBLE FRACTURE OR EXTREME TRAUMA.", advice_te: "ఎముక విరిగినట్టు సంకేతం.",
      precautions: ["DO NOT MOVE THE LIMB AT ALL", "Call an ambulance IMMEDIATELY"],
      precautions_te: ["కదిలించవద్దు", "వెంటనే 108 కి కాల్ చేయండి"],
      emergency: true 
    },

    // 8. Eyes & Ears
    "eye irritation": { 
      category: "Eye & Ear", category_te: "కన్ను & చెవి",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Protect and soothe the eye.", advice_te: "కళ్లను సంరక్షించండి.",
      precautions: ["Wash the eye gently with clean, cool water", "STRICTLY avoid touching or rubbing", "Protect against dirt"],
      precautions_te: ["చల్లటి నీటితో కడుక్కోండి", "కళ్లను గీకవద్దు", "దుమ్ముకి దూరంగా ఉండండి"],
      medications: ["Refresh Tears (Lubricating drop)", "Saline Eye Wash"],
      medications_te: ["పవర్ లేని ఐ-డ్రాప్స్ (Refresh Tears)", "సెలైన్ వాటర్ కంటి రక్షణకు వాడండి"],
      emergency: false 
    },
    "ear pain": { 
      category: "Eye & Ear", category_te: "కన్ను & చెవి",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Relieve ear pressure.", advice_te: "నొప్పిని తగ్గించండి.",
      precautions: ["Do NOT insert ear swabs or objects", "Apply a warm compress outside the ear", "Avoid water inside"],
      precautions_te: ["చెవిలో పత్తి (బడ్స్) పెట్టవద్దు", "చెవి బయట గోరువెచ్చని కాపడం పెట్టండి"],
      medications: ["Paracetamol or Ibuprofen (for inner pain)", "Ototek or Ciplox ear drops (Consult doctor first)"],
      medications_te: ["నొప్పి కోసం పారాసెటమాల్", "ఇయర్ డ్రాప్స్ (డాక్టర్ చూసాకే వేయాలి)"],
      emergency: false 
    },

    // 9. Limbs
    "leg pain": { 
      category: "Limb Issues", category_te: "చేతులు & కాళ్ళు",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Alleviate limb stress.", advice_te: "నొప్పి నివారణ.",
      precautions: ["Take complete rest", "Elevate the limb above heart level", "Avoid heavy walking"],
      precautions_te: ["విశ్రాంతి తీసుకోండి", "కాలుని దిండు పైన కొంచెం ఎత్తులో ఉంచండి"],
      medications: ["Ibuprofen or Paracetamol", "Pain relief balms (Zandu Balm, Moov)"],
      medications_te: ["ఇబూప్రోఫెన్ లేదా పారాసెటమాల్", "బామ్ (Zandu/Moov) పూయండి"],
      therapy: ["Gentle walking to promote blood circulation", "Calf raises (slowly standing on tip-toes)"],
      therapy_te: ["రక్త ప్రసరణ కోసం నెమ్మదిగా నడవండి", "కాలి వేళ్ళ మీద నెమ్మదిగా నిలబడి సాగదీయండి"],
      emergency: false 
    },
    "hand stiffness": { 
      category: "Limb Issues", category_te: "చేతులు & కాళ్ళు",
      severity: "Mild", severity_te: "తక్కువ",
      advice: "Restore mobility slowly.", advice_te: "చేతి కదలికలను సరిచేయండి.",
      precautions: ["Rest the hand", "Apply gentle warmth"],
      precautions_te: ["చేతికి విశ్రాంతి ఇవ్వండి", "గోరువెచ్చని నీటితో కాపడం పెట్టండి"],
      medications: ["Pain relief gel (Volini/Omnigel)"],
      medications_te: ["నొప్పి తగ్గించే ఆయింట్మెంట్"],
      therapy: ["Open and close fists extremely slowly", "Wrist circular rotations clockwise and anticlockwise"],
      therapy_te: ["చేతులని నెమ్మదిగా పిడికిలి బిగించి వదలండి", "మనికట్టును కుడి, ఎడమ వైపు తిప్పండి"],
      emergency: false 
    },
    "numbness": { 
      category: "Limb Issues", category_te: "చేతులు & కాళ్ళు",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Restore circulation safely.", advice_te: "రక్త ప్రసరణను పెంచండి.",
      precautions: ["Engage in gentle movement or massage", "Elevate the limb"],
      precautions_te: ["ఆ స్థలాన్ని నెమ్మదిగా మసాజ్ చేసుకోండి", "కాళ్ళను ఎత్తులో పెట్టుకోండి"],
      therapy: ["Shake out the hands or legs gently", "Massage the area in firm upward strokes toward the heart"],
      therapy_te: ["కాలు లేదా చేతిని నెమ్మదిగా కదిలించండి", "కింది నుండి పైకి (గుండె వైపు) సున్నితంగా మసాజ్ చేయండి"],
      emergency: false 
    },

    // 10. Neuro
    "dizziness": { 
      category: "Neurological", category_te: "నరాల సంబంధిత",
      severity: "Moderate", severity_te: "మధ్యస్థం",
      advice: "Prevent falling.", advice_te: "కింద పడకుండా చూసుకోండి.",
      precautions: ["Sit or lie down IMMEDIATELY", "Do not stand up quickly", "Drink water slowly"],
      precautions_te: ["వెంటనే నేలపై కూర్చోండి/పడుకోండి", "వేగంగా నిలబడకండి", "నీరు నెమ్మదిగా త్రాగండి"],
      therapy: ["Focus your eyes on a single stationary object", "Deep breathing exercises (Inhale 4s, Hold 4s, Exhale 4s)"],
      therapy_te: ["ఒక వస్తువుని కదపకుండా గమనిస్తూ ఉండండి", "దీర్ఘంగా శ్వాస తీసుకోండి (విశ్రాంతి వ్యాయామం)"],
      emergency: false 
    },
    "fainting": { 
      category: "Neurological", category_te: "నరాల సంబంధిత",
      severity: "Emergency", severity_te: "అత్యవసరం",
      advice: "Restore blood flow.", advice_te: "నరాలకి బలం పునరుద్ధరించండి.",
      precautions: ["Lay the person completely flat", "Elevate legs", "Check breathing"],
      precautions_te: ["వ్యక్తి కాళ్లను ఎత్తులో పెట్టి పడుకోబెట్టండి", "వెంటనే లేవకపోతే అంబులెన్స్‌కు కాల్ చేయండి"],
      emergency: true 
    },
    "seizures": { 
      category: "Neurological", category_te: "నరాల సంబంధిత",
      severity: "Emergency", severity_te: "అత్యవసరం",
      advice: "Protect from self-injury.", advice_te: "దెబ్బలు తగలకుండా రక్షించండి.",
      precautions: ["Clear hard objects IMMEDIATELY", "Do NOT restrain them", "Do NOT put anything inside mouth", "Call for help"],
      precautions_te: ["బలవంతంగా పట్టుకోకండి, నోట్లో ఏదీ పెట్టవద్దు", "ఫిట్స్ ఆగకముందే హాస్పిటల్‌కు ఫోన్ చేయండి"],
      emergency: true 
    },
    "loss of consciousness": { 
      category: "Neurological", category_te: "నరాల సంబంధిత",
      severity: "Emergency", severity_te: "అత్యవసరం",
      advice: "SEVERE EMERGENCY.", advice_te: "ప్రమాదకరమైన పరిస్థితి.",
      precautions: ["Check breathing", "Begin CPR if not breathing", "CALL AN AMBULANCE IMMEDIATELY"],
      precautions_te: ["ఊపిరి ఆడకపోతే వెంటనే CPR ప్రారంభించండి", "వెంటనే 108 కు కాల్ చేయండి"],
      emergency: true 
    }
  },
  
  keywords: {
    "fever": ["fever", "hot", "temperature", "జ్వరం", "jvaram", "jaram"],
    "headache": ["headache", "head hurts", "pain in head", "తలనొప్పి", "thala noppi"],
    "fatigue": ["fatigue", "tired", "exhausted", "weak", "నీరసం", "neerasam", "alasata"],
    "body pain": ["body pain", "body ache", "all over hurt", "ఒళ్లు నొప్పులు", "ollu noppulu"],
    "chills": ["chills", "shivering", "freezing", "చలి", "chali", "vanuku"],
    
    "cough": ["cough", "coughing", "దగ్గు", "daggu"],
    "cold": ["cold", "sneezing", "runny nose", "జలుబు", "jalubu"],
    "sore throat": ["sore throat", "throat hurts", "swallowing hurts", "గొంతు నొప్పి", "gonthu noppi"],
    "breathing difficulty": ["breathing difficulty", "can't breathe", "shortness of breath", "choking", "శ్వాస ఇబ్బంది", "shvasa ibbandi", "oopiri adatam ledu"],
    
    "chest pain": ["chest pain", "chest hurts", "heart pain", "heart attack", "ఛాతీ నొప్పి", "chathi noppi", "gunde noppi"],
    "chest tightness": ["chest tight", "tightness in chest", "heavy chest", "ఛాతీ బరువు", "chathi baruvu"],
    "palpitations": ["palpitations", "heart racing", "heart beating fast", "heart pounding", "గుండె దడ", "gunde dada"],
    "chest pain with sweating": ["chest pain and sweating", "sweating and chest pain", "sweating with chest pain", "ఛాతీ నొప్పి మరియు చెమట", "gunde noppi chemata"],
    
    "stomach pain": ["stomach pain", "tummy ache", "belly hurts", "stomach ache", "కడుపు నొప్పి", "kadupu noppi"],
    "diarrhea": ["diarrhea", "loose motions", "watery stool", "running stomach", "విరేచనాలు", "virechanalu"],
    "vomiting": ["vomiting", "throw up", "puke", "nausea", "వాంతులు", "vanthulu"],
    "acidity": ["acidity", "heartburn", "acid reflux", "ఎసిడిటీ", "gas trouble", "kadupulo manta"],
    "cramps": ["cramps", "stomach cramp", "కడుపు నొప్పి రావడం", "kadupu noppi ravadam"],
    
    "rashes": ["rashes", "rash", "red spots", "దద్దుర్లు", "daddurlu"],
    "redness of eyes": ["red eyes", "redness of eyes", "bloodshot eyes", "కళ్ళు ఎర్రబడటం", "kallu errabadi"],
    "black spots": ["black spots", "dark spots", "నల్లటి మచ్చలు", "nalla machalu"],
    "itching": ["itching", "itchy", "scratching", "దురద", "durada"],
    "allergies": ["allergies", "allergic reaction", "hives", "అలెర్జీ", "allergy"],
    
    "cut": ["cut", "slit", "gash", "sliced", "గాయం", "gaayam", "tegindi"],
    "burn": ["burn", "burnt", "scald", "కాలిపోవడం", "kaalindi"],
    "swelling": ["swelling", "swollen", "puffed", "వాపు", "vaapu"],
    "bleeding": ["bleeding", "blood", "losing blood", "రక్తం", "raktham", "blood ravadam"],
    "heavy bleeding": ["heavy bleeding", "a lot of blood", "bleeding heavily", "blood gushing", "ఎక్కువ రక్తం", "yekkuva raktham"],
    
    "sprain": ["sprain", "twisted", "rolled ankle", "బెణుకు", "benuku"],
    "fracture": ["fracture", "broken bone", "crack in bone", "ఎముక విరగడం", "emuka virigindi"],
    "muscle pain": ["muscle pain", "muscle hurt", "muscle sore", "కండరాల నొప్పి", "kandaraala noppi"],
    "joint pain": ["joint pain", "knee pain", "elbow pain", "joints hurt", "కీళ్ల నొప్పి", "keella noppi"],
    "severe swelling": ["severe swelling", "deformity", "bone sticking out", "bone out of place", "looks deformed", "massive swelling", "విపరీతమైన వాపు", "bhari vaapu"],
    
    "eye irritation": ["eye irritation", "eyes burning", "కంటి మంట", "kanti manta"],
    "ear pain": ["ear pain", "ear ache", "ear hurts", "చెవి నొప్పి", "chevi noppi"],
    
    "leg pain": ["leg pain", "leg hurts", "calf pain", "కాలు నొప్పి", "kaalu noppi"],
    "hand stiffness": ["hand stiffness", "stiff hand", "can't move fingers", "చేతి బిగుసుకొనిపోవడం", "cheyi bigusuku"],
    "numbness": ["numbness", "numb", "can't feel", "తిమ్మిరి", "thimmiri"],
    
    "dizziness": ["dizziness", "dizzy", "lightheaded", "spinning", "తల తిరగడం", "thala thiragadam"],
    "fainting": ["fainting", "fainted", "passed out lightly", "feeling faint", "కళ్ళు తిరిగి పడిపోవడం", "kallu thirigi"],
    "seizures": ["seizures", "seizure", "convulsions", "fits", "మూర్చ వ్యాధి", "fits ravadam"],
    "loss of consciousness": ["loss of consciousness", "unconscious", "won't wake up", "passed out permanently", "not responding", "స్ృహ కోల్పోవడం", "spruha ledu"]
  }
};
