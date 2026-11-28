# Portfolio copy draft

For `src/content/projects.ts` and `src/content/site.ts`.
Tone: plain, confident, specific. All figures are from the live sites or their case studies; none are invented results.

`headerLine` is a new, shorter line for the case-page header so the full `insight` is not repeated under the key number. The case page will need to use `headerLine` there.

Marker `pos` values are percentages on the current 16:10 screenshots in `public/projects/<slug>.jpg` (the same crops as `/workspace/portfolio/shots/`).

---

## Tokenscope

**slug:** `tokenscope`
**live:** https://tokenscope-murex.vercel.app/
**keyNumber:** `83.3%`

**oneLiner:**
What an LLM prompt costs per month, for people about to ship.

**headerLine:**
The reply, not the prompt, drives most of the bill.

**insight:**
On the support-bot sample, 83.3% of a ₹67,276.80 monthly bill is the model's reply. Trimming the prompt helps, but it is usually not the main lever.

**problem:**
If you ship an LLM feature, the price list is per million tokens, which is hard to feel. A 400-token support prompt looks cheap until you run it 5,000 times a day for a month, and most playgrounds only show a token count or a cost per request.

**decision:**
I led with the monthly cost at a set volume, and broke the request into system, examples, user, and reply, instead of stopping at a token count. I left out quality scores and charts I could not honestly stand behind. The product has one job: show what this costs.

**notes:**

1. title: The monthly number first
   body: The first thing on the screen is ₹67,276.80 a month on GPT-6.2 Sol at 5,000 requests a day, not a token count or a cost per call. A 400-token prompt only becomes a decision once you see it at production volume.
   pos: { x: 20, y: 18 }

2. title: The reply drives the bill
   body: The Reply card is 400 tokens and 83.3% of the cost: ₹56,064 a month. On this support-bot sample, shortening the system prompt helps less than people expect, because the model's answer is the part that actually dominates the bill.
   pos: { x: 90, y: 56 }

3. title: Cutting an example helps
   body: "Cut this example · save ₹2,999/mo" sits on the few-shot block it would remove, so the saving is tied to something you can see. It is a real cut, and still a fraction of the ₹56,064 tied to the reply, which is why both numbers belong on the same screen.
   pos: { x: 38, y: 66 }

---

## Needfire

**slug:** `needfire`
**live:** https://needfire.vercel.app/
**case study:** https://needfire.vercel.app/case-study
**keyNumber:** `82`

**oneLiner:**
A Monday brief for SaaS founders with no customer-success hire.

**headerLine:**
A score she can check, and re-weight, herself.

**insight:**
A founder will not email a customer because a model said 82. Risk is a rule-based score, built from signals she can check and re-weight herself.

**problem:**
Most early SaaS founders find out a customer is leaving after the decision is already made. Payments, renewal dates, and support tickets live in different tools, and the platforms that try to join them up are built for customer-success teams they do not have.

**decision:**
The obvious alternative was a predicted churn score from a model. I rejected that. A founder will not email a customer because a model said 82 and offered no reason she can check, so Needfire uses a weighted, rule-based score from signals she already understands: a login drop, unused seats, support sentiment, a failed payment, a champion leaving, and a renewal inside 30 days. In Settings she can change each weight, and the lists update immediately.

**notes:**

1. title: A brief, not a dashboard
   body: The home screen is a few KPIs, three accounts that cannot wait, and a short at-risk table. I cut trends, playbooks, and a wall of charts so a founder can name who needs her, and why, before standup.
   pos: { x: 22, y: 24 }

2. title: A reason she can check
   body: Northshore Legal is scored 87 because the champion left, not because a model said so. The same reason appears in the table below, and in Settings she can change the weight of that signal and watch the lists move.
   pos: { x: 41, y: 40 }

3. title: Drafts she sends herself
   body: Each Can't wait card ends with Draft email. Needfire writes the message in three tones, and she copies it into her own inbox. A button that sent the mail for her would have been faster, and a trust problem.
   pos: { x: 72, y: 54 }

---

## AdsGPT Command Center

**slug:** `adsgpt-command-center`
**live:** https://adsgpt-command-center.vercel.app/
**keyNumber:** `4×`

**oneLiner:**
A morning brief for agency leads running 20+ ad accounts.

**headerLine:**
Overspend is a day at 4× the 90-day high.

**insight:**
Overspend is flagged when a day's spend passes 4× the 90-day high.

**problem:**
Agency leads managing 20+ accounts across Google, Meta, DV360, and Amazon spend Monday piecing together platform tabs and pacing sheets, then still walk into client stand-ups blind. Overspend and tired creatives often show up after the budget is already gone, or after CTR has been sliding for days.

**decision:**
Overspend is a rule the lead can check: today's spend is more than 4× the highest daily spend in the last 90 days, not a model score. The brief ranks every client by severity in one table. It does not replace the ad platforms, and it does not apply budget changes on its own. Suggested actions are reviewable, and the last one can be undone.

**notes:**

1. title: The 4× overspend line
   body: The Overspend alerts card counts accounts whose spend today is more than 4× their highest daily spend in the last 90 days. That is a line the lead can check against Today's spend in the table, instead of trusting a score with no workings.
   pos: { x: 53, y: 50 }

2. title: Filter to what needs you
   body: The pills show All 20, then Overspend 3, Watch 5, and Healthy 12. A media planner can hide the healthy accounts and only work the ones that broke a rule this morning.
   pos: { x: 22, y: 65 }

3. title: Worst accounts rise first
   body: BigBasket and Swiggy Instamart sit at the top with Overspend tags and today's spend of ₹5,00,000 and ₹3,10,000. The table is sorted by severity, so the lead starts where the money is breaking, not in alphabetical order across four platforms.
   pos: { x: 76, y: 85 }

---

## How I work

For the three homepage columns. Titles as specified.

**Find the real number**
I look for the figure a decision actually turns on: the monthly cost of a prompt at volume, a risk score built from signals you can see, or a day that spent 4× its 90-day high.

**Design for trust**
If someone has to email a customer or change a live budget, they should see how the number was built, be able to change the weights, and keep the final click themselves.

**Ship and check**
I ship a walkthrough that works in the browser, then go back and fix what the live build got wrong, from a cost figure that clipped mid-animation to type that was too small to read.

---

## About

I'm finishing a B.Voc in Animation and Graphic Design at Sandip University in December 2026. I did two internships at Suenos Entertainment, one in 3D animation and one in graphic design, and then moved into AI product and UX work. I find AI genuinely fascinating. It's where product development is happening now, and where it's going.
