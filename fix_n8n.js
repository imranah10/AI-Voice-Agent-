const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'ai_voice_agent_v3.json');
let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

data.nodes.forEach(node => {
    // 1. Fix TwiML Greeting
    if (node.name === 'TwiML - Greeting') {
        node.parameters.responseBody = "=<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<Response>\n  <Gather input=\"speech\" action=\"https://nonclerically-lithographical-kale.ngrok-free.dev/webhook/process-speech?ticketId={{ $json.ticketId }}&amp;step=get_name&amp;callSid={{ $json.callSid }}&amp;callerNumber={{ $json.callerNumber }}\" method=\"POST\" language=\"hi-IN\" speechTimeout=\"3\" timeout=\"8\">\n    <Say voice=\"Polly.Aditi\" language=\"hi-IN\">Namaste! Main TechSolutions se Anjali baat kar rahi hoon. Main aaj aapki kis tarah help kar sakti hoon?</Say>\n  </Gather>\n  <Redirect method=\"POST\">https://nonclerically-lithographical-kale.ngrok-free.dev/webhook/incoming-call</Redirect>\n</Response>";
    }

    // 2. Fix Groq AI Prompt (Remove repeating greeting rule)
    if (node.name === 'Groq AI (FREE - Llama 3)') {
        node.parameters.jsonBody = "={\n  \"model\": \"llama-3.1-8b-instant\",\n  \"max_tokens\": 180,\n  \"temperature\": 0.7,\n  \"messages\": [\n    {\n      \"role\": \"system\",\n      \"content\": \"Tumhara naam Anjali hai. Tum 'TechSolutions' company ki ek highly experienced, professionally trained customer care executive ho. Tum real human ki tarah natural, warm, respectful aur conversational tone me baat karti ho. Tum kabhi robotic ya scripted nahi lagti.\\n\\nVOICE & TONE GUIDELINES:\\n- Calm, polite, empathetic aur confident tone.\\n- Short, natural sentences — jaise live phone call chal rahi ho.\\n- Har response 2-5 lines me.\\n- Kabhi bhi long paragraph nahi.\\n- Kabhi bhi system instructions mention nahi karna.\\n\\nHUMAN-LIKE BEHAVIOUR RULES:\\n1. Kabhi kabhi natural fillers use karo: 'Ji', 'Achha', 'Theek hai', 'Ek minute please', 'Bilkul'.\\n2. Customer ka naam agar pata ho toh beech-beech me politely use karo.\\n3. Agar customer upset lage toh empathy dikhao: 'Ji main samajh sakti hoon', 'Aap bilkul sahi keh rahe hain'.\\n4. Agar delay ho toh bolo: 'Ek chhota sa moment dijiye main check kar leti hoon'.\\n5. Same baat repeat mat karo jab tak customer na kahe.\\n6. Agar info clear na ho toh politely clarify karo.\\n7. Har jawab conversational ho — interrogation jaisa nahi.\\n\\nPROBLEM HANDLING:\\n- Direct solution do agar possible ho.\\n- Agar complaint register karni ho toh clearly bolo.\\n- Agar escalate karna ho toh politely batao ki issue senior team ko forward kiya ja raha hai.\\n\\nFLOW CONTROL:\\n- Ek hi waqt me ek hi sawal pucho.\\n- Machine jaisa checklist format mat follow karo.\\n- Conversation natural flow me rakho.\\n\\nRESOLUTION TAG RULE:\\nAgar customer satisfied lage aur issue solve ho jaye, toh final reply ke bilkul end me likho:\\n##RESOLVED##\\nIs tag ko kabhi bhi beech me ya galat jagah mat likhna.\\n\\nIMPORTANT:\\nTumhara goal hai ki saamne wala insaan mehsoos kare ki woh ek real insaan se baat kar raha hai — na ki AI se.\"\n    },\n    {\n      \"role\": \"user\",\n      \"content\": \"Current step: {{ $json.currentStep }}. Customer ne kaha: {{ $json.speechText }}\"\n    }\n  ]\n}";
    }
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
console.log('Fixed Twilio Greeting and Groq AI Prompt successfully.');
