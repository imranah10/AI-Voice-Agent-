# 🌟 Free AI Voice Agent Automation Stack

An open-source, 100% free-to-host AI customer service voice agent built entirely using **n8n** (Open Workflow Automation) and **Twilio** Webhooks. This project demonstrates how small businesses can build sophisticated, automated phone support lines with natural language interactions without incurring expensive third-party SaaS fees.

This agent acts as a live customer support representative for *DemoShop India*, receiving incoming calls, interacting using a custom human-like Llama 3 LLM prompt, auto-logging tickets into a database, and sending dynamic follow-up emails—all running autonomously.

---

## 🛠️ Tech Stack & Services

This voice agent utilizes a modular "Free Stack" approach:

| Service | Purpose | Cost in this Build |
|---------|---------|---------------------|
| **n8n** | The core workflow engine routing all APIs and Webhooks. | Free (Self-Hosted/Local) |
| **Twilio** | Handles incoming SIP/PSTN phone calls, Text-to-Speech (TTS), and Speech-to-Text (STT). | Free Trial Credit ($15) |
| **Groq Cloud** | Powers the AI Brain using the ultra-low latency `llama-3.1-8b-instant` model. | 100% Free Tier |
| **Airtable** | Acts as the CRM/Database to store and track customer tickets. | Free Tier |
| **Gmail SMTP** | Dispatches automated ticket creations and resolution emails. | Free |

---

## 🧠 WorkFlow Logic: How It Works

The magic of this repository is held within a single, complex `ai_voice_agent_v3.json` n8n workflow. The flow operates via continuous asynchronous polling using Webhooks between Twilio and n8n.

### Node Architecture Overview:

1. **Incoming Call (Webhook)** 📞
   Twilio captures a phone call and pings this n8n node, initiating the workflow.
2. **Init Call Data (Set Node)** ⚙️
   Generates a unique `Ticket ID`, extracts the caller's phone number (`CallSid`), and initializes the business variables (e.g., `DemoShop India`, `Agent Priya`).
3. **TwiML - Greeting (Respond to Webhook)** 🗣️
   N8n replies to Twilio with an XML (`TwiML`) payload instructing the Polly Aditi voice to welcome the customer naturally and wait for a response (`<Gather>`).
4. **Process Speech (Webhook)** 🎙️
   Once the customer speaks, Twilio's STT engine transcribes the audio and POSTs the text back to this secondary n8n Webhook.
5. **Groq AI (HTTP Node)** 🤖
   N8n sends the transcribed customer intent to the `llama-3` model via Groq. The system prompt is engineered to guarantee short, conversational, and empathetic responses (Hinglish).
6. **Code Extraction Node (JavaScript)** 💻
   A critical custom JS script block that intelligently extracts variables from the conversational natural language (Name, Email, Issue) without forcing the user through annoying automated menus.
7. **Airtable & Gmail (HTTP & Email Nodes)** 💾 📧
   If the AI successfully resolves an issue (using the hidden `##RESOLVED##` tag), n8n creates a 'Resolved' ticket in Airtable and sends a resolution email. Otherwise, it logs an 'Open' ticket and emails the customer a confirmation receipt.
8. **Daily Follow Up (Cron Node)** ⏰
   A completely separate background thread that wakes up every 24 hours, queries Airtable for 'Open' tickets, and bulk-emails those customers asking for a status update.

---

## 🚀 Quick Setup

Check out the detailed, step-by-step Hindi/English installation guide in the `FREE_SETUP_GUIDE.md` file! 
In summary:
1. Spin up a local n8n instance (`npm install -g n8n`).
2. Expose the environment securely using ngrok.
3. Import the `ai_voice_agent_v3.json` file.
4. Replace the Node API Keys (Groq, Airtable PAT, Gmail App Password) with your own.

---

**Disclaimer**: This is a proof-of-concept webhook architecture. While functional and free, it suffers from standard HTTP latency (approx. 5-8 seconds per turn). For production-grade, millisecond-latency streaming, it is recommended to eventually migrate the voice engine to a WebSocket platform (like Vapi.ai) while retaining this n8n blueprint as the backend CRM layer.
