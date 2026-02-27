# 🚀 AI Voice Agent - 100% FREE Setup Guide
### Ek Bhi Rupaya Nahi Lagega Demo Ke Liye!

---

## 🆓 POORA FREE STACK

```
📞 Phone Calls      → Twilio FREE Trial ($15 credit, ~500+ calls)
🤖 AI Brain         → Groq API (Llama 3.1) — COMPLETELY FREE
💾 Database         → Airtable FREE (1,200 records)
📧 Email            → Gmail SMTP — FREE
⚙️ Automation       → n8n Self-Hosted — FREE
🌐 Hosting (n8n)    → Render.com / Railway.app — FREE Tier
```

**Total Monthly Cost = ₹0** (jab tak demo mode mein ho)

---

## 📋 STEP 1: Groq API (FREE AI - Koi Card Nahi Chahiye!)

> Yeh OpenAI se better hai demo ke liye - BILKUL FREE!

1. **console.groq.com** par jao
2. "Sign Up" karo (Google se bhi ho sakta hai)
3. Left sidebar → **API Keys** → **Create API Key**
4. Key copy karke rakho: `gsk_xxxxxxxxxxxx`
5. Workflow mein `YOUR_GROQ_API_KEY_HERE` replace karo

**Free Limits:** 14,400 requests/day — demo ke liye bahut zyada hai!

---

## 📋 STEP 2: Airtable (FREE Database - Excel Jaisa!)

> MongoDB se easy hai, browser mein sab dikhta hai!

1. **airtable.com** par FREE account banao
2. New Base banao → Name: "Customer Care System"
3. **Table 1 naam karo: "Tickets"**
4. Yeh columns banao:

| Column Name | Type |
|-------------|------|
| Ticket ID | Single line text |
| Customer Name | Single line text |
| Customer Phone | Phone number |
| Customer Email | Email |
| Issue | Long text |
| Status | Single select (Open, Resolved) |
| Call SID | Single line text |
| Created At | Date & Time |
| Resolved At | Date & Time |

5. Base URL se Base ID copy karo:
   `airtable.com/appXXXXXXXXXX/...` → `appXXXXXXXXXX` yeh hai Base ID
6. Account → Developer Hub → Personal Access Token banao

---

## 📋 STEP 3: Gmail SMTP Setup (FREE Email)

1. Gmail account mein jao
2. **myaccount.google.com** → Security
3. **2-Step Verification** ON karo (agar nahi hai)
4. Search: "App Passwords" → Select karo
5. App: **Mail**, Device: **Other** → "AI Voice Agent" type karo
6. Generate → **16-character password** copy karo (space hata do)

**n8n SMTP Credentials:**
```
Host: smtp.gmail.com
Port: 587
Security: STARTTLS
Username: tumhara.email@gmail.com
Password: [16 char app password]
```

---

## 📋 STEP 4: Twilio (FREE Trial - $15 Credit)

1. **twilio.com** par FREE account banao
2. Email verify karo, phone verify karo
3. Console mein jao → **Get a Phone Number**
4. Indian number nahi milega free mein, US number milega (+1)
   - Demo ke liye US number theek hai!
5. Note karo:
   - **Account SID**: `ACxxxxxxxxxx`
   - **Auth Token**: `xxxxxxxxxx`
   - **Phone Number**: `+1XXXXXXXXXX`

6. **Incoming Call Webhook set karo:**
   - Phone Numbers → Active Numbers → Apna number click karo
   - "A call comes in" → Webhook
   - URL: `https://YOUR_N8N_URL/webhook/incoming-call`
   - Method: **HTTP POST**

---

## 📋 STEP 5: n8n Install + Run (FREE)

### Option A: Apne Computer Par (Sabse Fast - LOCAL)

```bash
# Step 1: Node.js install karo (nodejs.org se)

# Step 2: n8n install karo
npm install -g n8n

# Step 3: Start karo
n8n start

# Step 4: Browser mein kholo
# http://localhost:5678
```

**Problem:** Twilio tumhare localhost ko reach nahi kar sakta.
**Solution:** ngrok use karo (FREE):

```bash
# ngrok.com se download karo
ngrok http 5678
# Tumhe milega: https://abc123.ngrok.io
# Yahi URL use karo Twilio mein
```

### Option B: Render.com (FREE Cloud Hosting)

1. **render.com** par account banao
2. New → **Web Service** → Connect GitHub
3. Ya directly: render.com → New → **Docker**
4. Image: `docker.n8n.io/n8nio/n8n`
5. Environment Variables add karo:
   ```
   N8N_HOST=0.0.0.0
   N8N_PORT=5678
   N8N_PROTOCOL=https
   WEBHOOK_URL=https://YOUR-RENDER-URL.onrender.com
   ```
6. Free plan select karo → Deploy
7. URL milega: `https://yourapp.onrender.com`

---

## 📋 STEP 6: Workflow Import + Configure

1. n8n open karo (localhost:5678 ya render URL)
2. **"New Workflow"** → Top right **"..."** → **"Import from File"**
3. `ai_voice_agent_v3.json` upload karo
4. Workflow import hoga

### Ab Yeh 3 Jagah Update Karo:

#### A. Groq Node mein:
```
"Bearer YOUR_GROQ_API_KEY_HERE"
→ Replace with: "Bearer gsk_tumharaaslikey"
```

#### B. Airtable Nodes mein (3 nodes):
```
"YOUR_AIRTABLE_BASE_ID"
→ Replace with: "appXXXXXXXXXX"
```

#### C. TwiML Nodes mein (2 nodes):
```
"https://YOUR_N8N_URL/webhook/..."
→ Replace with: "https://abc123.ngrok.io/webhook/..."
```

---

## 🔑 n8n Credentials Setup

### Airtable Credential:
1. n8n → Settings → Credentials → New
2. Search: "Airtable Token API"
3. Paste: Airtable Personal Access Token

### Gmail SMTP Credential:
1. n8n → Settings → Credentials → New
2. Search: "SMTP"
3. Fill:
   - Host: `smtp.gmail.com`
   - Port: `587`
   - User: `tumhara@gmail.com`
   - Password: `16char app password`

---

## 🧪 TEST KAISE KARO

### Method 1: Direct Webhook Test (Bina Call Ke)
n8n mein "Test Workflow" button dabao:
```json
{
  "CallSid": "TEST123",
  "From": "+919876543210",
  "To": "+12025551234",
  "SpeechResult": "Mera naam Rahul hai"
}
```

### Method 2: Real Call Test
1. Twilio Console → **Phone Numbers**
2. Apne number par call karo (US number pe)
3. AI se baat karo!

---

## 🏢 NAYE BUSINESS KE LIYE (Client Onboarding)

Jab naya client aaye, bas **3 jagah change karo:**

### 1. "🔧 Init Call Data" node mein:
```javascript
businessName: "CLIENT KA BUSINESS NAME",
agentName: "Priya",  // ya koi bhi naam
```

### 2. Groq AI System Prompt mein:
```
"Tum [CLIENT NAME] ke customer care agent ho..."
```

### 3. Twilio mein:
- Client ka naya Twilio number add karo
- Webhook URL same rahega

**Bas! 10 minute mein naya client setup!**

---

## 📊 LIVE DATA DEKHNA

Airtable mein tumhara poora data dikha:
- **airtable.com** → Tumhara Base → Tickets
- Real-time mein saari calls, tickets, status sab dikh raha hoga!
- Filter kar sako: Open, Resolved, by date, by customer

---

## 💡 FREE LIMITS SUMMARY

| Tool | Free Limit | Kitne Calls |
|------|-----------|-------------|
| Groq API | 14,400/day | ~400 calls/day |
| Airtable | 1,200 records | 1,200 tickets |
| Twilio | $15 credit | ~500 calls |
| Gmail | 500 emails/day | 500 emails |
| Render.com | 750 hrs/month | Always on |

**Demo ke liye yeh POORA KAAFI hai!**

---

## 🔄 WORKFLOW FLOW DIAGRAM

```
📞 Customer Call Karta Hai
         ↓
🎙️ Twilio Call Receive → TwiML Greeting Play
         ↓
👤 Customer Naam Bolta Hai → Twilio STT
         ↓
🤖 Groq (Llama 3) → Response Generate
         ↓
🗣️ TwiML Response → Customer Ko Sunaya
         ↓
📧 Email Collect → Issue Collect
         ↓
    [Resolved?]
   YES ↓        NO ↓
💾 Airtable    💾 Airtable
   Update       Insert
📧 Resolution  📧 Ticket
   Email        Created
🗣️ Goodbye     🗣️ Continue
              Conversation
         ↓
⏰ Daily Cron → Open Tickets → Follow-up Email
```

---

## ❓ COMMON PROBLEMS

**Q: Twilio webhook kaam nahi kar raha?**
A: ngrok chal raha hai? URL sahi dala? HTTP POST select kiya?

**Q: Groq response nahi aa raha?**
A: API key sahi hai? `gsk_` se start hoti hai

**Q: Email nahi ja raha?**
A: App Password use kiya? Gmail 2FA ON hai?

**Q: Airtable data save nahi ho raha?**
A: Base ID sahi hai? `app` se start hota hai. Columns ke naam exact same hain?

---

*Made with ❤️ | 100% FREE Stack | Demo Ready*
