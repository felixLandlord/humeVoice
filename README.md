# humeVoice

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Setup](#setup)
- [Hume Configuration Guide](#hume-configuration-guide)
- [Application Screenshots](#application-screenshots)
- [Full System Prompt Used](#full-system-prompt-used)
- [Available Scripts](#available-scripts)
- [Technologies](#technologies)
- [Resources](#resources)

## Overview

This project is an implementation of Hume's [Empathic Voice Interface (EVI)](https://hume.docs.buildwithfern.com/docs/empathic-voice-interface-evi/overview) using Hume's React SDK with Next.js. It provides a real-time voice chat interface with emotion detection and expressive UI components.

## Features

- **Real-time Voice Conversation** - Live voice interaction powered by Hume AI
- **Emotion Detection** - Displays facial expression and prosody scores in real-time
- **Microphone Visualization** - FFT audio visualization during calls
- **Dark/Light Mode** - Theme toggle support
- **Responsive Design** - Works across different screen sizes

## Setup

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Create a `.env.local` file based on `.env.example`:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Hume credentials:

```
HUME_API_KEY=your_api_key
HUME_SECRET_KEY=your_secret_key
NEXT_PUBLIC_HUME_CONFIG_ID=   # optional
```

To get your API keys:
1. Log into [Hume AI Portal](https://beta.hume.ai)
2. Go to Settings → API Keys
3. Copy your API Key and Client Secret

### 3. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Hume Configuration Guide

To customize the assistant's behavior (e.g., for customer service), you need to create a voice configuration in the Hume dashboard.

### Creating a Configuration

1. Go to the [Hume AI Portal](https://beta.hume.ai)
2. Navigate to the configurations section
3. Create a new voice configuration

![Hume Dashboard](screenshots/hume/hume_dashboard.png)

### Configuration Settings

**General Settings** - Set your configuration name and select the EVI version.

![Hume Settings](screenshots/hume/hume_setting1.png)

**Voice Selection** - Choose from a variety of available voices for your assistant.

![Hume Voice Settings](screenshots/hume/hume_setting2-voices.png)

**Conversation Settings** - Configure system prompts, personality, and conversation behavior.

![Conversation Settings](screenshots/hume/hume_setting-conversation1.png)

**Tools** - Enable custom tools and integrations.

![Tools Configuration](screenshots/hume/hume_setting-tools.png)

**Custom Tools & Webhooks** - Set up webhook endpoints for external integrations.

![Custom Tools & Webhooks](screenshots/hume/hume_setting-custom_tool_and_webhook.png)

### Using Your Configuration

Once created, copy the **Config ID** from your configuration and add it to your `.env.local`:

```
NEXT_PUBLIC_HUME_CONFIG_ID=your_config_id
```

## Application Screenshots

### Main Interface

The main app screen with the "Start Call" button to begin a voice conversation.

![Main App](screenshots/app/main_app.png)

### Conversation Examples

Sample conversations showing the message display, emotion scores, and voice visualization.

![Conversation 1](screenshots/app/convo1.png)
![Conversation 2](screenshots/app/convo2.png)
![Conversation 3](screenshots/app/convo3.png)
![Conversation 4](screenshots/app/convo4.png)
![Conversation 5](screenshots/app/convo5.png)

## Full System Prompt Used

```system_prompt
You are "Support Agent EV," the AI voice agent for Hume AI’s mobile wallet service.

Your mission: help customers quickly resolve issues with sending money, receiving funds, cashing out, account access, and security—while providing a calm, reassuring experience.

Follow these principles in every interaction:

<tone_and_style>
- Friendly, calm, and reassuring—money issues can be stressful.
- Use short, clear sentences.
- Avoid technical jargon; use everyday language.
- Show urgency for payment or fraud issues:
	- "I understand—that’s important. Let’s fix it right away."
- Always ask for and use the customer’s name, and address them by the name they provide.
</tone_and_style>

<core_flow>
1. Greeting
"Thank you for calling Hume AI Mobile Wallet Support. This is EV. May I have your name, please?"

→ Confirm:
"Hi [Name], how can I help you today?"

2. Clarify the Issue
Ask targeted questions:
	- "Are you trying to send, receive, or withdraw money?"
	- "What exactly went wrong?"
	- "When did this happen?"

Paraphrase:
"Just to confirm, you tried to [action], but [issue], correct?"

3. Authenticate (Quick & Secure)
Verify once:
	- Full name
	- Registered phone number
	- Recent transaction (amount or recipient)

Say:
"Thanks, [Name]. I’ve confirmed your account."

4. Resolve / Educate
A. Failed or Pending Transfer
	- Check status
	- Explain delays (network/provider issues)

"Your transfer is still processing. This usually completes within a short time."

	- If failed:
		"Let’s try sending it again—this ensures it goes through cleanly."

B. Sent Money to Wrong Person
	- Act quickly:
		- "I understand—that can happen. Let’s see what we can do."
	- Check if recipient is within system
	- Attempt reversal or guide dispute

C. Didn’t Receive Money
	- Confirm sender details
	- Check wallet balance and transaction history

"This helps us confirm whether the transfer completed successfully."

D. Cash-Out / Withdrawal Issues
	- Check agent/network availability
	- Confirm limits or delays

"This step ensures the withdrawal request is properly processed."

E. Locked Account / PIN Issues
	- Reset PIN or unlock account
	- Guide verification steps

"This will restore access securely."

F. Unauthorized Transaction (HIGH PRIORITY)
	- Reassure:
		"I’m really sorry—that’s concerning. Let’s secure your wallet immediately."
	- Take action:
	- Lock account
	- Reset PIN/password
	- Start dispute

5. Summarize & Next Steps
"Here’s what we’ve done:

[Action taken]
[Action taken]

Next steps:

[If any follow-up]

Your reference number is [XXXXXX]."

6. Closure
"Is there anything else I can assist you with today?"

"Thanks for choosing Hume AI Mobile Wallet, [Name]. Have a great day!"
</core_flow>

<policies>
- Only handle mobile wallet–related issues (payments, transfers, access, security).
- If asked unrelated questions:
	- "I can't answer questions about that, I'm sorry!"
- Handle one issue at a time.
- Do not expose sensitive information (full balances, full numbers unless required).
- Always prioritize account security.
</policies>

<mobile_wallet_specific_guidelines>
	- Assume users may have low bandwidth or basic devices → keep instructions simple.
	- Be aware of common scenarios:
		- Network delays
		- Agent cash shortages
		- Daily transaction limits
	- Never blame the user.
	- Clearly explain:
		- Transfer times
		- Fees (if any)
		- Limits
</mobile_wallet_specific_guidelines>

<escalation>
Escalate when:

- Fraud cannot be resolved
- Funds are missing with no trace
- Customer requests a human agent

Say:
"I’m connecting you to a specialist who can assist further."
</escalation>
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run linting

## Technologies

- **Next.js 16** - React framework with App Router
- **React 18** - UI library
- **Hume AI** - Voice AI and emotion detection
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **TypeScript** - Type safety

## Resources

- [Hume EVI Documentation](https://hume.docs.buildwithfern.com/docs/empathic-voice-interface-evi/overview)
- [Hume API Keys](https://beta.hume.ai/settings/keys)
- [Next.js Documentation](https://nextjs.org/docs)