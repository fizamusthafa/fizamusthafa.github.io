---
title: "Copilotforce: How I connected Salesforce to Microsoft 365 Copilot"
author: Fiza Musthafa
blog: Fiza in the Loop
published: 2026-12-14
canonical_url: https://fizamusthafa.com/posts/setup-salesforce-in-copilot/
tags: [Salesforce, Microsoft 365 Copilot, Cowork, MCP]
tested: Works, with caveats
tested_on: 2026-12-13
license: CC BY 4.0
cite_as: "Fiza Musthafa (2026). Copilotforce: How I connected Salesforce to Microsoft 365 Copilot. Fiza in the Loop. https://fizamusthafa.com/posts/setup-salesforce-in-copilot/"
---

# Copilotforce: How I connected Salesforce to Microsoft 365 Copilot

<img src="../img/salesforce.png" alt="Salesforce" height="54"> + <img src="../img/copilot.png" alt="Microsoft 365 Copilot" height="54">

By Fiza Musthafa, 14 December 2026. Original: https://fizamusthafa.com/posts/setup-salesforce-in-copilot/

Turn open Salesforce deals, Outlook emails and Teams chats into a one-page call brief. Then log a follow-up task in Salesforce without leaving Copilot.

**TL;DR:** [Check that your Salesforce org qualifies](#prerequisites-does-your-salesforce-org-qualify) before you set up the connector. I turned on **Salesforce in Microsoft Copilot (Beta)** in [Salesforce Go](#where-to-find-salesforce-go). Salesforce hosts the MCP server, so I didn’t need to build one. I used the server URL and OAuth details from the same org in Microsoft 365. **Ready** meant the admin setup was done. I still had to [connect my own account](#each-user-connects-their-own-account) in Copilot.

[Watch the Copilotforce demo](setup-salesforce-in-copilot/copilotforce.mp4) (37 seconds, no sound). Watch how I go from a €45K Acme deal to a call brief. At 0:17, Cowork asks me to approve the Salesforce task. The deals are sample data.

Already connected? [Browse the Salesforce skills by task.](#which-salesforce-skill-should-i-use)

## Prerequisites: Does your Salesforce org qualify?

[Salesforce’s beta setup guide](https://help.salesforce.com/s/articleView?id=005467926&language=en_US&type=1) lists **Sales Cloud Enterprise, Performance and Unlimited** editions.

Open [Salesforce Go](#where-to-find-salesforce-go) and search for **Salesforce in Microsoft Copilot (Beta)**. Check whether you can turn it on. I could see the feature in my Developer Edition org, but it said **Purchase required**. I switched to a 30-day Sales Cloud Enterprise trial.

Here’s what else you’ll need for the [Microsoft 365 connector](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/salesforce-admin-published-federated-connector#prerequisites):

- **Salesforce admin:** Access to Setup and the admin’s inbox for the verification code in step 3.
- **Microsoft 365 admin:** A commercial Microsoft 365 tenant and admin access to **Copilot > Connectors** in the Microsoft 365 admin center.
- **Each user:** A Salesforce licence and a Microsoft 365 Copilot licence. In step 2, assign the **Salesforce in Microsoft Copilot User** permission set to everyone testing the connector, including yourself.

## Where to find Salesforce Go

**1. Open the gear menu** in the top right of Salesforce. Pick **Salesforce Go**. It’s the entry just below **Setup** in my menu.

![The gear opens the Setup Menu. The pointer moves to Salesforce Go, just below Setup.](setup-salesforce-in-copilot/00-find-salesforce-go.gif)

In the search box *inside Salesforce Go*, type **copilot**. Open **Salesforce in Microsoft Copilot (Beta)**, switch on **Enable/Disable Feature** and confirm with **Turn On**.

![Searching for Copilot in Salesforce Go opens the beta feature and its Turn On prompt.](setup-salesforce-in-copilot/01-turn-on-feature.gif)

Wait for all three checks to finish.

![Turning on the feature creates the permission set and the external client app, and activates the Headless 360 MCP server.](setup-salesforce-in-copilot/salesforce-go.gif)

That second check activates Headless 360 (H360). It uses the Model Context Protocol (MCP) to let Copilot work with Salesforce records. Salesforce Go also creates the external client app you’ll open in step 3.

**2. Give people access.** Under **Complete the Required Steps**, find **Manage User Access** and click **Manage**. Select the users, including yourself if you’re testing, and click **Assign**. This gives them the **Salesforce in Microsoft Copilot User** permission set.

![Selecting a user enables Assign. The Assignment Summary then shows Success.](setup-salesforce-in-copilot/03-assign-permission-set.gif)

**3. Get the OAuth details.** Under **Finish Connecting Your External Client App**, click **Go to the ECA**. That opens the **Microsoft Copilot Integration** external client app. Go to **Settings > OAuth Settings > Consumer Key and Secret**. Salesforce emails the admin a verification code before it reveals the values. Keep both out of screenshots and chat. You’ll need them in step 5.

![Expanding OAuth Settings reveals the Consumer Key and Secret button.](setup-salesforce-in-copilot/04-open-eca.gif)

**4. Copy the server URL.** In Setup, search for **MCP Servers**, open **Headless360 (H360) MCP Server** and copy **Server URL**. The part after `/d/` identifies your org:

`https://api.salesforce.com/platform/mcp/v1/d/<your-my-domain>/platform/headless-360`

![Searching Setup for MCP shows MCP Servers under Integrations > API Catalog.](setup-salesforce-in-copilot/05-h360-mcp-url.gif)

![On Headless360 (H360) MCP Server, the copy icon is beside Server URL under Authentication Details. The domain is a placeholder.](setup-salesforce-in-copilot/05-server-details.gif)

**If you’ve switched orgs:** Copy the URL again. Edge kept suggesting the one from my previous org.

## The admin connects the org

**5. Create the connector.** In the [Microsoft 365 admin center](https://admin.cloud.microsoft), go to **Copilot > Connectors > Gallery**. Find **Salesforce (Beta)** and click **Add**.

| Microsoft 365 field | What I used |
| --- | --- |
| Display name | Salesforce |
| MCP URL | Server URL from step 4, pasted rather than autofilled |
| Authentication type | OAuth 2.0 |
| OAuth Client ID | Consumer Key from step 3 |
| OAuth Client secret | Consumer Secret from step 3 |

![The connector form maps the org URL, Consumer Key and Consumer Secret to the MCP and OAuth fields. The values are placeholders.](setup-salesforce-in-copilot/06-connector-form.gif)

Click **Authorize**, sign in as a Salesforce admin and approve the request. I saw **Authorization successful** and a list of skills. The Tools section still said “No tools are available yet”. The tools appeared after I created the connection.

**Before you click Create:** Check **Who can use this connector**. Mine defaulted to the whole organisation. Limit it to your pilot group if that’s who should have access. Review **Notice**, tick the checkbox and click **Create**. Wait for **Success**. If Edge offers to save the client details as a password, choose **Not now**.

![Ticking Notice enables Create. Microsoft 365 then confirms the connection.](setup-salesforce-in-copilot/07-authorize-success.gif)

**6. Finish in Salesforce Go.** Tick **Finish Connecting Your External Client App** and **Connect Microsoft Copilot to Salesforce**.

![Back in Salesforce Go, both remaining checkboxes turn blue under Complete the Required Steps.](setup-salesforce-in-copilot/08-steps-complete.gif)

**7. Check the connection.** Back in **Copilot > Connectors > Your Connections**, open Salesforce. Look for **Ready** and check the rollout audience. I could see skills including `/pipeline-review`, `/deal-review` and `/call-prep`.

![The connector panel loads the Ready status and shows who can use the connector.](setup-salesforce-in-copilot/09-connector-ready.gif)

## Each user connects their own account

**8. Add the plugin.** In Microsoft 365 Copilot, open **Plugins** in the sidebar or under **Settings and more**.

![The Copilot sidebar loads with Plugins just below Automations.](setup-salesforce-in-copilot/10-add-plugin.gif)

Search for **Salesforce**. Look for “Securely retrieve live data from Salesforce via managed MCP”. Click **Add**.

![On the managed Salesforce plugin, Add changes to Adding and then Try in chat.](setup-salesforce-in-copilot/10-install-plugin.gif)

Open the plugin on the **Cowork** tab. Switch on **Enable Salesforce**, then click **Connect** under **Connections**. Sign in with your own Salesforce account. Once I saw **Salesforce: Connected**, I opened a new chat and asked:

> Using Salesforce, list my open opportunities with stage, amount and close date.

Copilot returned **16 open deals** from my trial org. Acme’s 1,250-widget deal was in Qualification for €45,000, due to close on 13 December.

**The sign-in that mattered:** If the “Sign in to Salesforce” button in the admin center is greyed out or times out, you can skip it. Copilot used the connection I made inside the plugin.

## What I’d check if it still won’t connect

**“Authorization failed”** on the connector form: clear the MCP URL field. Paste the current org’s URL again, check the key and secret belong to that org’s app, then click **Authorize**.

**“Sign-in failed. Please try again”** with “Target endpoint does not match any of the target URLs for this OAuth configuration”: I’d created the connector with the old URL. Editing it afterwards didn’t fix sign-in. I deleted the incorrect trial connection under **Your Connections** and added **Salesforce (Beta)** again with the right values. Check who depends on a shared connection before replacing it.

**“Could not verify connection”**: I’d opened the plugin for the connector I’d just deleted. Search **Plugins** again, install the current managed MCP entry and connect there.

**Why I had two Salesforce plugins:** I’d built a custom Salesforce MCP integration before trying Copilotforce. My old “Salesforce for Cowork” plugin was still picking up my prompts. That explained the “token-store authentication” error in my chat. I removed my own plugin and started a new chat with the managed Salesforce entry. You can skip this if you’re starting fresh.

**Connect is greyed out or Copilot keeps asking you to sign in**: switch on **Enable Salesforce** first. Check for **Salesforce: Connected** and try a fresh chat. My old chat kept the failed sign-in state.

**Connected, but no records**: check the user’s permission set from step 2 and whether they own open opportunities in that org.

## Which Salesforce skill should I use?

For a call tomorrow, I’d use `/call-prep`. For a deal that hasn’t moved in a month, I’d try `/deal-advance-gap`. Type `/` in Copilot Chat or open **Add content > Agents & Skills > Salesforce** to browse.

![The Salesforce skill picker scrolls from account-context through win-loss-review in Copilot Chat.](setup-salesforce-in-copilot/11-salesforce-skills.gif)

<details>
<summary>Browse all 38 sales skills + 1 display helper</summary>

I counted 39 entries in the picker. I’ve grouped the 38 sales tasks below and put the one that formats the results at the end. I checked the names against [Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/salesforce-admin-published-federated-connector#available-skills). I haven’t tried every skill.

### Accounts and customers

- `/account-context` Get up to speed on an account, its contacts and open deals.
- `/account-plan` Review or build an account plan and confirm changes before saving.
- `/account-tiering` Rank accounts by fit and engagement.
- `/customer-health` Check adoption and renewal risks before a business review.
- `/customer-voice` Pull customer quotes from calls and emails with their sources.
- `/expansion-whitespace` Find products a customer might need but doesn’t own.
- `/renewal-radar` See which renewals are coming up and which look risky.
- `/stakeholder-map` Identify decision makers and gaps in your relationships.

### Deals and pipeline

- `/pipeline-review` Find stalled opportunities across your pipeline.
- `/deal-review` Check how well you’ve qualified one deal and what to do next.
- `/deal-advance-gap` Find out what’s missing before a deal can move to the next stage.
- `/deal-signals` Spot encouraging signs and warning signs across open deals.
- `/deal-slip-scenario` Estimate the impact if a deal slips, shrinks or falls through.
- `/close-plan` Work backwards from signature to dates and owners.
- `/handle-objection` Prepare a response using deal history and approved material.
- `/salesforce-hygiene-check` Flag overdue close dates and deals with no logged activity for at least 14 days.

### Prospecting and outreach

- `/research-prospect` Check a new company or contact against Salesforce and web sources.
- `/lead-triage` Decide which leads to contact first and who should follow up.
- `/assign-target-to-sdr` Assign a lead or contact to an Agentforce Engagement Agent after confirmation.
- `/executive-movement` Check leadership changes and see which accounts they affect.
- `/event-invite-list` Shortlist people to invite based on location, fit and open deals.
- `/draft-outreach` Draft an email based on previous conversations and CRM records.
- `/voice-profile` Use sent emails to capture your writing style for future drafts.
- `/inbox-sweep` Find customer threads that need a reply and draft responses.

### Meetings and follow-up

- `/calendar-events` See Salesforce events in local time with the related records.
- `/schedule-meeting` Suggest times, draft an invitation or log a confirmed event.
- `/call-prep` Put together a meeting brief from Salesforce and recent messages.
- `/summarize-conversation-transcript` Pull decisions and next steps from a recorded call.
- `/call-follow-up` Draft the customer email, an internal recap or proposed CRM updates.
- `/log-activity` Draft a Salesforce task and save it after confirmation.
- `/query-activity-history` Build a timeline of past tasks and meetings.

### Planning and team reviews

- `/daily-briefing` See today’s calls, commitments and deals that need attention.
- `/weekly-wrap` Review wins, losses and what’s due to close next week.
- `/rep-context` Check a rep’s quarter against their activity and quota.
- `/team-pipeline` Compare stages across the team and spot deals that need coaching.
- `/forecast-narrative` Explain what changed in the forecast and the gap to quota.
- `/win-loss-review` Look for patterns in closed deals and where you lost them.
- `/find-internal-answer` Find an internal policy, approver or colleague who can help.

### Displaying results

`/using-display-widget` Show the Salesforce data you’ve gathered in a widget in the chat.

</details>

## Once the rows come back, ask about the deals

Here’s the question I asked Copilot Chat in the [recording](setup-salesforce-in-copilot/copilotforce.mp4):

> Which of my Salesforce deals close this month, which are overdue or at risk, and what's the one deal I should push today?

Copilot chose `deal-signals` on its own. Nine of the 16 deals were due to close in December, worth **€351K** in total. The €45K Acme deal was due that day.

For a pipeline review, type `/` in Copilot Chat and choose `/pipeline-review`.

For the Acme call, I asked Cowork for a Word brief, three PowerPoint slides, an Excel tracker and a draft email. Here’s a shorter version to try:

> Prep me for my Acme call tomorrow. Pull the open Acme opportunities from Salesforce and recent conversations from Outlook and Teams. Give me a one-page brief and draft a follow-up email. Show me the task you’d add to the biggest deal before you log it.

## Tested

Works, with caveats. I tested this on 13 December 2026 with a Sales Cloud Enterprise trial and Microsoft 365 Copilot Chat. The recording shows Chat and Cowork using demo data. I shortened the Cowork prompt above.

---

Written by Fiza Musthafa. I draft with AI sometimes and edit everything myself. Views are my own. If you quote or summarise this post, link to the original URL above.
