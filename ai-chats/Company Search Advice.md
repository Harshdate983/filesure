**You:**

# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Monday, 28 December at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**Design counts as much as the code.** Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video, 10 minutes or less,** with your screen, face and voice. Show the page working, explain one design decision you are proud of, walk through the code, and show at least one place the AI got something wrong and how you caught it.

**Without the AI chats and the video, the project is not reviewed.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?
- i have to perform my best any stragery

* * *

**ChatGPT:**

Harsh, this is a very good opportunity to demonstrate your skills. My recommendation is to treat this as a **real product engineering assignment, not just a college-level search project.**

You have approximately three days before the deadline. The biggest mistake would be spending all three hours writing code and ignoring design, testing, AI-chat documentation and the demo video.

I want you to approach this like a developer joining FileSure's engineering team.

# 1. Understand what FileSure is actually testing

They aren't simply asking you to build a search bar. They are evaluating five things:

| Evaluation area | What will impress them |
| --- | --- |
| Search quality | Finds misspellings, old names and company numbers |
| UI/UX | Professional, trustworthy financial/legal product |
| Engineering | Clean, understandable, maintainable code |
| AI usage | Good prompts, verification and corrections |
| Ownership | You can explain and modify your own code |

**My strategy: aim for a polished, working product with excellent search quality rather than an unnecessarily complicated tech stack.**

# 2. The product I recommend building

Think of the page as a miniature version of FileSure's real company database.

**FileSure** · (Company Registry)

**Find an Indian company.**

Search registered names, former names and CINs across the company registry.

Search company name or CIN...

---

Try: Tata Consultency Services · (Fuzzy search)

Total companies

**600** · States

**Multiple** · Search

**Smart**

---

**Search results**

**ABC Technologies Private Limited**

CIN: U72900MH2020PTC123456

(Active) · (Private Limited) · (Maharashtra)

Formerly known as: ABC Digital Solutions Private Limited

Illustrative design concept. Company information above is fictional.

This is the visual direction I'd target:

- Dark forest green or deep navy for trust.
- Off-white background.
- Clean typography.
- Plenty of whitespace.
- Minimal borders and subtle shadows.
- Clear status badges.
- Search as the main focus.
- Results that are easy to scan.

Avoid making it look like a generic admin dashboard.

# 3. Technology stack: keep it simple but strong

I recommend this stack:

![React Logo Vector PNG | Modern JavaScript UI Library Emblem  - freepng](https://images.openai.com/static-rsc-4/v_YRxkVgaIO4SDeoNvs8wqFWCUPPpZZsL5kVx_ktDQiKtZgMAHiSkxHMJjDkyVuTICNI24RF-lwOIJxaeydWu09nWdyQFsirfUWfJani7GSpYOfLBE-LNBdDDc_8acLBouV10tSEh5cWrc3WFWUieGkP2unLzBMX37Q6Sq2WqGs?purpose=inline) · **React + Vite**

Frontend and fast development setup

---

![Tailwind CSS Logo PNG Vector (AI,  SVG) Free Download](https://images.openai.com/static-rsc-4/hCunqWZtSTQOp6kyRy6etYyXPd4hgXgCzyX8xJ4lU5Afpi5X5R1-IRiOZnp4l7GyJ7cfpvqnsgI1Enss4MD3W12uAfvVfaNzZix938uaP-BA39hy-D_Y-glDNRx_NI09r3_Uhr1FI5ooexE7ImJgRF7zHMNC14HvZapPIE6qTkI?purpose=inline) · **Tailwind CSS**

Responsive and consistent styling

---

![Fuse.js - Landing Page Visual by usrnk1 on Dribbble](https://images.openai.com/static-rsc-4/ik16B6RNC1Pa4FbLOLVMZ43H9zMdQzXAttxqF6cFZO2R-NffG3uDKhXBblFiKLBxJ5IYEGb5T_EqRpyiOh_gOHgShOrswxz5ualr9hlUEcRHQwv5sKm8DoVuWji6Cpq4Qlqu3C2jlTQIxeuewHMxnHuH7b3E7uVC_wuJdBwnCKI?purpose=inline) · **Fuse.js**

Fuzzy search and typo tolerance

---

![Papa Parse (@papaparse) on X](https://images.openai.com/static-rsc-4/Yx4PRL2EZbQ3tNmt-oNUDTa3NsiWskWMSRX2rAinDxUYhYvtSRAWD4LPHaHHReU-dBJjsb4gR1Oe03z9oV4fdJ4pk27aWof65GCrSZy86hA2XE3VkaXJmiNFzSmz04PxiMslF5gzbWNDK4ysCov9Dwn-EQ5VcHsXciJiHVN2YAc?purpose=inline) · **PapaParse**

Read and parse the supplied CSV

---

![Vercel Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/8TAj-zf1VCcSSsYlZU2FV-jgicMp4LL_P-wmFbyR9IoRDHWEr8znucI68J8OVBYnfpzuoVsHAQ5wQHWY9RfLOM8QGxEGWJfKfpya1kumRWPhhxAQdF-HG19aKEuZXcG5bTok40Pe5u1NVNM4gJ0hsxlLoP7r5m5EalRWYQSX2Ds?purpose=inline) · **Vercel**

Free public deployment

Useful documentation:

- [React](https://react.dev/?utm_source=chatgpt.com)
- [Vite](https://vite.dev/?utm_source=chatgpt.com)
- [Fuse.js](https://www.fusejs.io/?utm_source=chatgpt.com)
- [PapaParse](https://www.papaparse.com/?utm_source=chatgpt.com)
- [Vercel](https://vercel.com/?utm_source=chatgpt.com)

**Why this stack?**

600 records are small enough to search directly in the browser. You don't need to build a backend, authentication system or database for this assignment.

A frontend-only application will also be easier to deploy and demonstrate.

# 4. The most important part: search quality

This is where I would spend the most engineering effort.

Don't implement just a normal `.includes()` search.

Implement multiple search strategies.

| Search type | Example |
| --- | --- |
| Exact company name | Reliance Industries |
| Misspelled name | Relians Industries |
| Old company name | Previous registered name |
| CIN | Exact company identification number |
| Partial CIN | First few characters |
| Different spacing | RelianceIndustries |
| Case insensitive | RELIANCE INDUSTRIES |

### Recommended search architecture

**User enters search query**

↓

**Normalize input**

Lowercase · Trim · Remove unnecessary punctuation

↓

**Search engine**

Exact CIN · Exact name · Old name · Fuzzy matching

↓

**Apply state and status filters**

↓

Ranked company results

### My recommended improvements

1. Give exact CIN matches priority over fuzzy name matches.
2. Search both current and former names.
3. Show which name matched: current name or former name.
4. Display the similarity/match reason where useful.
5. Sort results by relevance.
6. Apply filters without losing the search query.
7. Avoid returning hundreds of unrelated results for a very short query.

One important detail: inspect the CSV before writing the search logic. Determine whether former names are stored as separate columns, arrays or delimited strings. Don't assume its schema.

### Empty and error states

These are explicitly mentioned in the assignment, so don't neglect them.

| Situation | Expected behaviour |
| --- | --- |
| Empty search | Show helpful instructions and examples |
| No results | Explain that no companies matched |
| Typo | Offer a possible corrected query |
| Very long query | Handle safely without breaking layout |
| No results after filtering | Suggest clearing filters |
| Invalid characters | Handle gracefully |

For example, instead of showing:

"No results found."

Show:

> We couldn't find a matching company.
> 
> Try checking the spelling, searching by CIN, or removing one of your filters.

This small detail can improve the product experience significantly.

# 5. Features that will make your submission stand out

Don't add everything. Prioritize these features.

(P0) · **Essential features**

- Search current and previous names.
- Fuzzy matching.
- CIN search.
- State and status filters.
- Responsive layout.
- Empty and no-result states.

---

(P1) · **Features that differentiate you**

- Search result highlighting.
- Clear search and filters.
- Sort by relevance.
- Keyboard navigation.
- Search suggestions.
- Loading and error states.

---

(P2) · **Only if time remains**

- Recent searches.
- Copy CIN button.
- Company details drawer.
- Result count and active filter count.

I would particularly implement a company details drawer. Clicking a result could reveal all available information from the CSV, including former names, registration details, state and status.

This helps users distinguish companies with similar names.

---

# 6. Your execution strategy

You have until Monday, 28 December, 11:59 PM IST. I recommend finishing the actual application before the final day.

1. **Friday, 25 December – Preparation**
  (Today)
  - Download and inspect CSV.
  - Understand every column.
  - Decide the UI structure.
  - Create GitHub repository.
  - Prepare project architecture.
2. **Saturday, 26 December – Core development**
  - Set up React and Vite.
  - Load the CSV.
  - Implement Fuse.js.
  - Implement old-name and CIN search.
  - Build state and status filters.
  - Create the initial UI.
3. **Sunday, 27 December – Product quality**
  - Improve typography, colours and spacing.
  - Make responsive layouts.
  - Add empty and error states.
  - Test spelling mistakes and similar companies.
  - Fix bugs and improve search ranking.
  - Deploy to Vercel.
4. **Monday, 28 December – Submission**
  - Test live deployment on laptop and phone.
  - Verify public GitHub repository.
  - Export complete AI conversations.
  - Record demo video.
  - Verify all submission links.
  - Submit well before the deadline.

# 7. How to use AI strategically

This is probably the most interesting part of the assignment.

They explicitly say they are evaluating how you work with AI. Therefore, don't give AI one prompt saying:

"Build my entire company search website."

That doesn't demonstrate good engineering judgement.

Instead, work in small stages.

| Stage | What you ask AI to do |
| --- | --- |
| 1 | Inspect the CSV and explain its schema |
| 2 | Propose search architecture |
| 3 | Implement data parsing |
| 4 | Implement fuzzy search |
| 5 | Build the UI |
| 6 | Implement filters |
| 7 | Test edge cases |
| 8 | Review and improve code |

### Use this as your first AI prompt

You can start with ChatGPT or Cursor.

I'm building a company search application for a take-home engineering assignment from FileSure.

The application must search 600 fictional Indian companies using:
- Current company names
- Previous company names
- Company identification numbers (CIN)
- Misspelled company names using fuzzy matching

It must also support state and company status filters.

Tech stack:
- React
- Vite
- JavaScript
- Tailwind CSS
- Fuse.js
- PapaParse

I want to build a production-quality frontend, not a generic student project.

First, do NOT generate the entire application.

Start by:
1. Understanding the supplied CSV structure.
2. Identifying all searchable fields.
3. Identifying possible data-quality issues.
4. Proposing a clean application architecture.
5. Explaining how you would implement accurate fuzzy search without generating too many false positives.

Wait for my approval before implementing anything.

Explain your technical decisions in beginner-friendly language. Do not invent CSV columns or company information.

**My advice:** Keep your AI conversations. Ask questions, challenge its suggestions, and test what it produces.

Don't blindly accept generated code.

# 8. How to test it like a professional developer

This is where you can separate yourself from other candidates.

Create a dedicated test checklist and actually execute it.

| Test | Expected result |
| --- | --- |
| Exact company name | Correct company appears first |
| One spelling mistake | Correct company still appears |
| Search former name | Current company is found |
| Exact CIN | Correct company appears |
| Partial CIN | Relevant company appears |
| Same company names | User can distinguish them |
| State filter | Only selected state |
| Status filter | Only selected status |
| Both filters | Both conditions apply |
| Random search | Helpful no-results message |
| 200-character query | No crash or broken layout |
| Mobile screen | No horizontal overflow |

**Important:** Use actual companies from the CSV for your tests. Don't make up test records and then claim the application passed real-data tests.

I would also test multiple similar company names to make sure fuzzy matching doesn't rank the wrong company first.

# 9. GitHub repository structure

Keep your repository professional.

```text
filesure-company-search/
│
├── public/
│   └── companies.csv
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── CompanyCard.jsx
│   │   ├── CompanyDetails.jsx
│   │   └── EmptyState.jsx
│   │
│   ├── hooks/
│   │   └── useCompanySearch.js
│   │
│   ├── utils/
│   │   ├── search.js
│   │   └── normalize.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── ai-chats/
│   ├── chat-01-planning.md
│   ├── chat-02-search-engine.md
│   ├── chat-03-ui-development.md
│   └── chat-04-testing.md
│
├── README.md
├── package.json
└── .gitignore
```

The AI chat filenames are just examples. Preserve the complete, actual conversations, including your own messages. Don't summarize or recreate them.

Your README should contain:

- Project overview.
- Features.
- Tech stack.
- Installation instructions.
- How fuzzy search works.
- Search architecture.
- Screenshots.
- Live deployment link.
- Known limitations.

# 10. The AI mistake demonstration

This is particularly important because FileSure explicitly asks you to show an instance where AI got something wrong.

Don't manufacture a mistake.

Look for a genuine issue during development. For example:

- AI assumes the CSV contains a `previous_name` field, but the actual column is different.
- AI implements fuzzy matching but ranks an unrelated company above an exact match.
- AI applies filters incorrectly when the search query changes.
- AI produces a mobile layout with horizontal overflow.

Then demonstrate:

1. What you asked AI.
2. What it generated.
3. How you tested it.
4. What was wrong.
5. How you corrected it.
6. How you verified the fix.

This demonstrates that you're not just an AI code generator. You're an engineer who can evaluate AI output.

# 11. Your final video strategy

Keep the video around 6–8 minutes.

**Suggested video structure**

1. **0:00–0:45 — Introduction**
  Introduce yourself and explain the problem.
2. **0:45–2:30 — Live application demo**
  Show exact search, typo search, old-name search, CIN search and filters.
3. **2:30–3:30 — Responsive design**
  Show mobile and laptop layouts.
4. **3:30–5:00 — Code walkthrough**
  Explain CSV loading, normalization, Fuse.js and ranking.
5. **5:00–6:30 — AI usage**
  Show one genuine AI mistake and how you caught and corrected it.
6. **6:30–7:30 — Closing**
  Explain your design decision and what you would improve with more time.

Make sure your face, screen and voice are all present. Don't just record your screen and add background music.

# 12. Final submission checklist

**Submission progress** · **0/17**

- [ ] Live website opens without login

- [ ] All 600 CSV records are available

- [ ] Current-name search works

- [ ] Former-name search works

- [ ] Misspelling search works

- [ ] CIN search works

- [ ] State and status filters work

- [ ] Mobile and desktop layouts tested

- [ ] Empty and no-results states implemented

- [ ] Public GitHub repository accessible

- [ ] README and setup instructions included

- [ ] All full AI chats exported into ai-chats/

- [ ] Chat exports checked for complete user messages

- [ ] AI chat share links included

- [ ] Demo video recorded with face, screen and voice

- [ ] Genuine AI mistake and correction demonstrated

- [ ] All submission links tested

Submission portal: [FileSure – Send your work](https://careers.filesure.in/project/send?utm_source=chatgpt.com).

Deadline: **Monday, 28 December 2026, 11:59 PM IST.**

---

# My final recommendation

There are three things I would prioritize above everything else:

1. **Search accuracy:** The application must find the correct company even when the user makes mistakes.
2. **Visual quality:** Make it look like a real legal and corporate information platform, not a tutorial project.
3. **Your understanding:** You should be able to explain every important part of the application without depending on AI during the interview.

Don't waste time adding authentication, a backend, payment integration or unnecessary AI features. The assignment is specifically about company search.

## Let's build this strategically

I suggest we work together in stages, rather than generating the entire project at once.

**Our first step should be understanding the actual 600-company CSV.** Upload the downloaded `companies.csv` here.

I'll help you inspect its columns, identify tricky records, design the search algorithm and create a development plan based on the real data.

The goal isn't just to submit a working project. It's to submit something that makes the FileSure team think: **this person understands how to build a product, use AI intelligently and take ownership of the result.**

* * *

**You:**

## &#x20;Final Tech Stack (proposal — confirm or tweak)

| Layer        | Choice                                               | Reason                                                  |
| ------------ | ---------------------------------------------------- | ------------------------------------------------------- |
| **Language** | JavaScript (ES6+) + Python (ML only)                 | JS is what JDs test; Python only for the ML model       |
| **Frontend** | React (Vite) + Tailwind CSS + React Router           | Most demanded frontend stack in internship JDs          |
| **Backend**  | Node.js + Express                                    | Pairs with React; simple REST APIs                      |
| **Database** | PostgreSQL                                           | Strong in JDs; already on your résumé (Smart Ambulance) |
| **Auth**     | JWT + bcrypt                                         | Standard interview topic; needed for real apps          |
| **ML**       | Python + pandas + scikit-learn + Flask microservice  | Simple to train, easy to explain in interviews          |
| **Tools**    | Git/GitHub, Postman, Docker (basic), Render + Vercel | Deployment proof + GitHub activity                      |

choose stack from this i want best application and also they are asking the ai chats so what i am thinking ;like i will also make a second chat whoich will actual work and you will be only giving the prompt

* * *

**ChatGPT:**

Harsh, I understand your strategy, and I actually like the idea of separating **technical planning from actual implementation**.

You want two AI conversations:

- **Chat 1 (this conversation):** Technical architect, project strategist and reviewer. I prepare detailed prompts, inspect decisions, challenge mistakes and help you understand the implementation.
- **Chat 2 (implementation conversation):** You give it the prompts, it writes the actual application, modifies files, runs tests and helps you deploy.

This is a good approach because your implementation conversation will contain a clear development history that you can export and submit to FileSure.

One important rule: **both conversations must be genuine and included in your AI-chat submission.** Don't manufacture conversations or present one AI's work as another's.

## 1. My decision on your proposed tech stack

I would tweak your stack rather than use it exactly as written.

Your proposed stack is good for general full-stack development and internship preparation. However, FileSure has given us one specific task: build a company search application over 600 records.

Adding authentication, PostgreSQL, Python, Flask and an ML model would increase complexity without solving the actual problem better.

### Recommended final stack

**Final technology choices** · (Recommended)

| Layer | Technology |
| --- | --- |
| Language | JavaScript ES6+ |
| Frontend | React + Vite |
| Styling | Tailwind CSS |
| Routing | Not required initially |
| Search engine | Fuse.js |
| CSV processing | PapaParse |
| State management | React hooks |
| Icons | Lucide React |
| Testing | Vitest + React Testing Library |
| Version control | Git + GitHub |
| Deployment | Vercel |

---

**Not required for this assignment**

- Node.js + Express
- PostgreSQL
- JWT + bcrypt
- Python + Flask
- pandas + scikit-learn
- Docker

### Why I'm removing some technologies

| Proposed technology | My decision | Reason |
| --- | --- | --- |
| Express | Remove | No backend operations needed |
| PostgreSQL | Remove | 600 records fit comfortably in browser memory |
| JWT / bcrypt | Remove | No login requirement |
| Python / Flask | Remove | Fuzzy search doesn't require an ML service |
| scikit-learn | Remove | A trained ML model adds unnecessary complexity |
| React Router | Remove initially | Only one search page |
| Docker | Optional | Doesn't improve this assignment |
| Postman | Optional | No API to test |

**One important distinction:** Fuse.js uses fuzzy matching; it isn't a machine-learning model. Don't call your application AI-powered just because it uses fuzzy search.

We can build sophisticated search behaviour without pretending to have trained an ML model.

Also, this stack is still valuable for your internship preparation. You can use your separate projects to demonstrate Express, PostgreSQL, JWT, Python and Docker. This assignment should demonstrate that you know when *not* to introduce unnecessary technologies.

# 2. Your two-chat strategy

**CHAT 1 — Architecture and supervision** · (This chat)

Responsibilities:

- Choose technologies.
- Prepare implementation prompts.
- Decide application architecture.
- Review technical decisions.
- Design test cases.
- Review AI mistakes.
- Prepare interview explanations.

↓

Detailed prompts and instructions

**CHAT 2 — Actual implementation** · (New chat)

Responsibilities:

- Inspect actual CSV.
- Create project files.
- Implement search.
- Develop UI.
- Run tests.
- Fix bugs.
- Deploy application.
- Explain generated code.

I recommend using ChatGPT or Cursor for Chat 2. If you use Cursor, make sure you can export its actual conversation history in the required Markdown format.

**Important:** FileSure asks for every AI conversation, not just your main implementation conversation. Save both chats, including any additional AI conversations you use. This current chat should also be exported.

# 3. First prompt for Chat 2

Create a new ChatGPT conversation or open Cursor, download the original CSV and provide the following prompt along with the CSV file.

# PROJECT: FileSure – Intelligent Company Search

You are my senior full-stack engineer, frontend architect and technical mentor.

I am building a take-home assignment for FileSure, an Indian company information platform. The task is to build a professional company search application over 600 fictional Indian companies.

This is an actual engineering assessment. The final application must be polished, functional, responsive, reliable and publicly deployed.

## 1. FINAL TECHNOLOGY STACK

Use ONLY the following technologies unless there is a strong technical reason to change something:

- JavaScript ES6+
- React
- Vite
- Tailwind CSS
- Fuse.js for fuzzy search
- PapaParse for CSV processing
- Lucide React for icons
- React Hooks for state management
- Vitest and React Testing Library for testing
- Git and GitHub
- Vercel for deployment

Do not introduce Express, PostgreSQL, authentication, Python, Flask, machine learning or Docker unnecessarily.

## 2. APPLICATION REQUIREMENTS

The application must support:

1. Search by current company name.
2. Search by previous company name.
3. Search by complete CIN.
4. Search by partial CIN.
5. Typo-tolerant fuzzy search.
6. Case-insensitive search.
7. Flexible spacing and punctuation.
8. State filtering.
9. Company status filtering.
10. Combined filters.
11. Relevant search result ranking.
12. Clear no-results and empty states.

Users must be able to distinguish companies with similar names.

## 3. DESIGN EXPECTATIONS

Design this as a real product that could be launched on filesure.in tomorrow.

Target audience:
- Chartered Accountants
- Lawyers
- Business owners
- Finance professionals

Design direction:
- Professional corporate aesthetic.
- Deep forest green or navy as the primary colour.
- Clean off-white background.
- Excellent typography and spacing.
- Restrained use of borders and shadows.
- Clear company status indicators.
- Well-designed search experience.
- Responsive desktop, tablet and mobile layouts.

Avoid generic dashboard templates and excessive gradients.

## 4. ENGINEERING RULES

- First inspect the actual CSV.
- Never assume column names or data structures.
- Preserve all 600 original records.
- Do not invent company information.
- Handle missing and malformed values safely.
- Normalize searchable fields consistently.
- Give exact CIN matches higher priority.
- Ensure exact name matches outrank weaker fuzzy matches.
- Search current and previous names.
- Prevent unrelated fuzzy results from dominating.
- Make filters work correctly with search.
- Avoid unnecessary dependencies.
- Write reusable, maintainable components.
- Do not hide errors or silently ignore failed operations.

## 5. WORKING METHOD

Work in small, controlled development phases.

Phase 1: Inspect the CSV and report its structure, columns, data quality and potential edge cases.

Phase 2: Propose the application architecture and search algorithm.

Phase 3: Create the React project and implement data loading.

Phase 4: Implement and test the search engine.

Phase 5: Build the complete responsive UI.

Phase 6: Implement filters, suggestions, highlighting and empty states.

Phase 7: Test the application against actual CSV records and edge cases.

Phase 8: Perform a UI and code quality review.

Phase 9: Prepare GitHub repository, README and deployment.

Do not attempt to generate the entire application in one response.

## 6. AI COLLABORATION EXPECTATIONS

I want to understand everything being built.

For every important implementation:
- Explain what you are doing.
- Explain why you chose that approach.
- Identify possible limitations.
- Tell me how to test it.
- Show me the files changed.

Do not claim something works unless it has actually been tested.

If you identify an error in your previous implementation, acknowledge it and correct it.

Do not fabricate test results, screenshots, AI conversations or deployment links.

## 7. FINAL DELIVERABLES

The final project must include:

- Fully working public website.
- Public GitHub repository.
- Clean project structure.
- README with setup instructions.
- Actual CSV dataset.
- Working search and filters.
- Responsive design.
- Test coverage for important search behaviour.
- Documented limitations.

The assignment additionally requires complete, genuine AI conversation exports in Markdown and a video demonstration. Do not generate or fabricate those records.

## YOUR FIRST TASK

Do not write any code yet.

Inspect the supplied CSV and provide:

1. Exact number of records.
2. All column names and their meanings.
3. Which columns should be searchable.
4. How previous company names are represented.
5. Missing values and data inconsistencies.
6. Duplicate or near-duplicate company records.
7. Potentially difficult search cases.
8. Your proposed search configuration and architecture.

Wait for my approval before proceeding to implementation.

# 4. How we will coordinate

Whenever Chat 2 completes a phase, bring its response here.

I'll help you:

- Review whether its technical approach is correct.
- Identify weaknesses.
- Prepare the next implementation prompt.
- Create independent test scenarios.
- Challenge incorrect AI-generated decisions.

I won't pretend to have tested code that I haven't seen. If you share the relevant files or output, I can review them properly.

# 5. One final piece of advice

Don't optimize this assignment for the number of technologies you can put on your résumé.

Optimize it for the quality of the engineering decisions you can defend.

For example, if the interviewer asks:

**"Why didn't you use PostgreSQL?"**

A strong answer is:

"The assignment provided only 600 static records. I evaluated the data size and requirements and chose client-side CSV processing with Fuse.js. This avoided unnecessary backend infrastructure while keeping search fast and deployment simple. If the dataset grows or requires live updates and multi-user operations, I'd consider a database-backed architecture."

That's the kind of answer that demonstrates engineering judgement.

**Let's start with Chat 2.** Get the actual CSV inspection report first. Don't let it generate the UI before understanding the data.

* * *

**You:**

wait first upto what level or  what are we building and also follow the instruction

* * *

**ChatGPT:**

Before we start coding, let's freeze the scope. We need to be clear about **exactly what product we're building, how far we're taking it, and what each AI chat is responsible for.**

My recommendation is to build a **production-quality frontend MVP of FileSure's Company Search**, not a basic search bar and not an entire company-information platform.

# 1. What exactly are we building?

**FileSure** · (Product MVP)

**Find the right company. Even when you get the name wrong.**

Search India's company registry using registered names, previous names and CIN.

Search company name, former name or CIN... · (Smart Search)

Companies

**600** · Search modes

**3+** · Filters

**2**

---

**Company results**

**Company registered name**

CIN: Actual CIN from the dataset

(Active) · (Private Limited) · (Maharashtra)

Previous name: Display if available in the dataset.

Illustrative interface, not actual CSV records.

The user journey:

1. User opens FileSure.
2. Enters a company name, even with spelling mistakes.
3. Search engine finds relevant matches.
4. User sees registered name, CIN, state, status and previous name.
5. User filters results.
6. User opens a company to inspect its available information.

# 2. What level are we building?

I propose three levels:

| Level | Description | Decision |
| --- | --- | --- |
| Level 1 | Basic search bar and result list | Too basic |
| Level 2 | Complete search MVP with polished UI, fuzzy search, filters and edge cases | (Our target) |
| Level 3 | Full FileSure platform with accounts, backend, filings, document storage and financial data | Outside scope |

We are targeting **Level 2, with selected Level 3-quality engineering practices.**

# 3. Exact features we will build

| Feature | Priority |
| --- | --- |
| Search by registered name | Essential |
| Search by previous name | Essential |
| Search by CIN | Essential |
| Typo-tolerant fuzzy search | Essential |
| State filter | Essential |
| Company status filter | Essential |
| Relevance-based ranking | Essential |
| Highlight matching text | Essential |
| Empty and no-results states | Essential |
| Mobile responsive design | Essential |
| Similar company differentiation | Essential |
| Company details drawer | Additional |
| Search suggestions | Additional |
| Copy CIN | Additional |
| Recent searches | Optional |

No login, payment, fake financial information, invented company details or unnecessary backend.

# 4. Final architecture

**React frontend**

Search page · Filters · Results · Details drawer

↓

**Search processing**

Normalization · CIN matching · Name matching · Fuzzy ranking

↓

**Fuse.js + PapaParse**

Search index and CSV parsing

↓

**companies.csv**

Original 600-company dataset

Deployment: Vercel. Repository: GitHub.

# 5. Two-chat working arrangement

| Responsibility | Chat 1 – Here | Chat 2 – Implementation |
| --- | --- | --- |
| Product planning | Lead | Follow |
| Architecture | Review and approve | Propose |
| Coding | Prepare prompts | Implement |
| Design | Define direction and review | Build |
| Testing | Design test scenarios and review | Execute |
| Debugging | Analyze shared errors | Fix |
| Documentation | Review | Create |
| Deployment | Guide and verify shared evidence | Deploy |

We will maintain a strict rule: Chat 2 does the actual implementation. I prepare prompts and independently review what you bring back.

# 6. Instructions we must follow throughout

1. Never generate the entire application in one prompt.
2. Inspect the real CSV before deciding the data model.
3. Never invent dataset fields or company details.
4. Never accept AI-generated code without testing.
5. Keep the application visually consistent.
6. Maintain a public GitHub repository with meaningful commits.
7. Preserve complete AI chat exports in `ai-chats/`.
8. Document at least one genuine AI mistake and its correction.
9. Make sure you understand the code well enough to modify it during the live interview.
10. Finish and verify everything before the deadline.

---

# 7. Before we begin, freeze these decisions

**1. Visual design direction**

- [ ] Premium corporate – forest green, off-white, sophisticated typography (recommended)

- [ ] Minimal modern – white, slate and subtle blue

- [ ] Dark professional – navy and charcoal

---

**2. Company details interaction**

- [ ] Slide-out details drawer (recommended)

- [ ] Separate company details page

- [ ] Expandable result cards

---

**3. AI development workflow**

- [ ] Two chats – you provide implementation prompts (recommended)

- [ ] ChatGPT planning + Cursor implementation

- [ ] One AI chat for everything

Confirm project direction

**My position:** Build something that looks like a small but serious corporate search product. Do fewer things exceptionally well. That is much more impressive than adding ten technologies that the assignment never asked for.

* * *

**You:**

why are we not builduing backend and database and auth

* * *

**ChatGPT:**

We're not building a backend, database, and authentication **because the FileSure assignment doesn't require them**. We're deliberately choosing the simplest architecture that solves the actual problem well.

But that doesn't mean backend development is unnecessary. Let's look at it from an engineering perspective.

## 1. What the assignment actually needs

The assignment gives us a CSV containing approximately 600 fictional companies. Our application needs to:

- Search company names and previous names.
- Search by CIN/company number.
- Handle spelling mistakes.
- Filter by state and company status.
- Display useful company information.
- Handle empty and invalid searches.

All this can be handled by a React application using the CSV as its data source.

## 2. What happens if we add a backend?

**Option A — Frontend-only architecture**

**React + Vite**

User interface and search logic

↓

**CSV + PapaParse**

Load and parse 600 company records

↓

**Fuse.js**

Fuzzy search, matching and ranking

Simple deployment on Vercel

---

**Option B — Full-stack architecture**

**React frontend**

↓

**Node.js + Express backend**

API endpoints and search processing

↓

**PostgreSQL database**

Store company records

More setup, deployment and maintenance

## 3. Do we need authentication?

No. Think about the user's journey:

1. Opens the company search website.
2. Searches for a company.
3. Views company details.
4. Applies filters.

There is no user account, personal dashboard, saved private data, or restricted access requirement.

Adding login and registration would introduce unnecessary features.

## 4. When would backend and database make sense?

| Requirement | Backend/database needed? |
| --- | --- |
| Search 600 static records | No |
| Typo-tolerant search | No |
| State/status filters | No |
| User registration/login | Yes |
| Admin manages company records | Yes |
| Regularly updated company data | Usually yes |
| Thousands/millions of records | Usually yes |
| Private user-specific search history | Yes |

## 5. My recommendation

(Recommended for this assignment)

Build the frontend-only version first, but structure the code professionally so that a backend can be introduced later.

Use:

- React + Vite
- Tailwind CSS
- JavaScript ES6+
- Fuse.js for fuzzy search
- PapaParse for CSV parsing
- Vitest for testing
- GitHub + Vercel for deployment

**One important thing:** A full-stack project isn't automatically a better project. A well-engineered solution that meets every requirement is stronger than an unnecessarily complicated one.

However, if your goal is also to demonstrate backend and database skills during the interview, we can build a full-stack version with Node.js, Express and PostgreSQL. It will take more time, but it is a valid choice.

My question: **Is your priority to maximise the assignment evaluation, or do you also want to demonstrate full-stack skills even if it adds complexity?**

* * *

**You:**

noo go with what company needs start but ui must be best with 3d animation also

* * *

**ChatGPT:**

Perfect. We'll build **exactly what FileSure needs**, not add backend, database, or authentication just to make the project look bigger.

But the UI will be treated as a major part of the submission. I want it to feel like a polished, premium SaaS product—not a basic college search project.

## Our confirmed direction

(Scope: Company Search MVP)   (Frontend only)

**Product:** FileSure — Company Intelligence Search

The experience should feel professional, modern, and interactive, with tasteful 3D motion rather than distracting animations.

## Visual design direction

> Interactive content unavailable: AsyncImageGroup

I suggest this visual direction:

- **Premium visual identity:** deep navy, forest green, soft off-white and subtle glass effects.
- **3D hero animation:** a floating, rotating abstract 3D object representing company data and connections.
- **Search experience:** large, prominent search bar with animated focus states and helpful suggestions.
- **Results:** clean company cards with status indicators, matching details and highlighted search terms.
- **Company details:** elegant slide-out drawer.
- **Microinteractions:** smooth transitions, hover effects, loading animations and filter interactions.
- **Responsive:** excellent desktop, tablet and mobile layouts.

The 3D animation should enhance the experience, not slow down the app or distract from searching. We'll use lightweight techniques where possible and respect reduced-motion settings.

## First step: start the implementation chat

Open a new ChatGPT conversation (Chat 2) and paste this prompt. We will not start writing code until the actual CSV structure has been inspected.

We are building a professional take-home assignment for FileSure.

**Project:** FileSure — Company Intelligence Search

**Objective:** Build a polished, production-quality company search application for approximately 600 fictional Indian companies using the provided CSV.

CSV URL:
https://careers.filesure.in/public/data/companies.csv

### Agreed technology stack
- React + Vite
- JavaScript ES6+
- Tailwind CSS
- Fuse.js for typo-tolerant fuzzy search
- PapaParse for CSV parsing
- Lucide React for icons
- Vitest for testing
- GitHub for source control
- Vercel for deployment

Do not add a backend, database, authentication or unnecessary infrastructure. The assignment does not require them.

### Product and UI direction

Build a premium SaaS-quality interface, not a generic student dashboard.

Visual direction:
- Deep navy, forest green and off-white palette.
- Sophisticated typography and consistent spacing.
- Beautiful company search interface.
- Tasteful 3D animated hero element representing company data or connected business entities.
- Smooth animations and microinteractions.
- Premium company result cards.
- Elegant company-details drawer.
- Excellent mobile responsiveness.
- Accessible controls and reduced-motion support.

Use lightweight 3D/CSS techniques where appropriate. Do not compromise search performance for visual effects. Avoid excessive gradients, clutter and unnecessary animation.

### Functional requirements
1. Search current company names.
2. Search previous company names.
3. Search exact and partial CIN/company numbers.
4. Handle spelling mistakes.
5. Support case-insensitive and punctuation-tolerant search.
6. Filter by state.
7. Filter by company status.
8. Allow combined filters.
9. Rank results sensibly by relevance.
10. Display enough real company information to distinguish similar names.
11. Highlight matching text.
12. Handle empty searches, no results, invalid input, loading and errors.
13. Work properly on mobile and desktop.

Never fabricate company data or assume CSV columns.

### IMPORTANT: First task only — inspect the CSV

Do not write code yet.

Download and inspect the actual CSV from the provided URL. Report:

1. Total number of company records.
2. All column names and what each represents.
3. Which fields contain current names, previous names and CIN.
4. How previous names are represented.
5. State and status field formats.
6. Missing, inconsistent or unusual values.
7. Duplicate and near-duplicate company records.
8. Examples of difficult search cases using actual records.
9. Recommended fuzzy-search strategy and ranking logic.
10. Proposed application architecture and folder structure.

Do not invent examples. Use actual CSV records.

After reporting your findings, STOP and wait for my approval before coding.

We will develop this in phases and test each phase properly. Explain important technical decisions in beginner-friendly language because I need to understand and explain the implementation during a live interview.

Once Chat 2 returns its CSV analysis, bring the complete response here. We'll review the data, approve the search architecture, and then move into implementation.

* * *

**You:**

# FileSure — CSV inspection report

**Source note:** Your brief mentions a URL, but no URL was included. I inspected the actual `companies.csv` already in the project folder (`61,117` bytes). I did not modify or create any project files and have not started the application.

**Workspace warning:** The folder also contains `organize-log.csv`, an unrelated personal file-operation log. It should not be bundled, committed, or deployed with FileSure. The existing `analyze-csv.js` is also not suitable as application code; its CIN pattern is wrong for this dataset and incorrectly flags all 600 records.

## 1. Total number of records

| Item | Finding |
|---|---|
| Data records | **600** |
| Header line | 1 |
| Total lines | 601 |
| Columns | **7** |
| Unique `company_number` values | **600** |
| Encoding / line endings | UTF-8-compatible ASCII, LF, no BOM |
| Quoted fields / embedded commas | None |

Use PapaParse rather than splitting on commas: the file is clean today, but proper CSV parsing protects us from quoted commas, BOMs, and malformed rows later.

## 2. Columns and what they represent

| Column | Meaning | Observed format |
|---|---|---|
| `company_number` | Company identification number, formatted like an Indian CIN | 21 characters, e.g. `U63241UP2023PTC100000` |
| `name` | Current registered / legal company name | Title case, ending in a legal suffix |
| `old_name` | Previous company name, if one exists | Optional; blank in 510 records |
| `state` | Indian state associated with the company | Full state name, e.g. `Uttar Pradesh` |
| `incorporated` | Date of incorporation | ISO date `YYYY-MM-DD` |
| `status` | Current company status | One of four exact labels |
| `paid_up_capital_inr` | Paid-up capital in Indian rupees | Whole number, no commas or currency symbol |

### The `company_number` structure

Every value follows this pattern:

`U 63241 UP 2023 PTC 100000`

| Part | Meaning |
|---|---|
| `U` | First character; all 600 begin with `U` |
| `63241` | Five-digit industry code |
| `UP` | Two-letter state code |
| `2023` | Four-digit year |
| `PTC` | Ownership code: 506 records (`PLC`: 94 records) |
| `100000` | Six-digit registration number |

All 600 match `^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`.

Internal consistency checks:

- Embedded state code matches `state` in **600/600** records.
- Embedded year matches the year in `incorporated` in **600/600** records.
- `PTC` matches names ending in `Private Limited`; `PLC` matches names ending in `Limited` in **600/600** records.
- The final six digits are unique across all 600 records.

## 3. Current names, previous names, and CIN

- **Current name:** `name`
- **Previous name:** `old_name`
- **CIN / company number:** `company_number`

Important search implications:

- **424** unique current names across 600 records.
- **424** records have no previous name; **90** have one.
- The same current name can belong to several different companies.
- A previous name can also be the current name of a different company.
- Legal abbreviations differ between the two name fields: current names use `Private Limited` / `Limited`, while old names also use `Pvt Ltd`.

## 4. How previous names are represented

- **90 of 600 records** have an `old_name`; **510 are blank**.
- Those 90 values use **86 unique previous names**.
- Each populated row contains **one single previous-name string**. There are no separators or multiple-name lists.
- Formatting is mixed:

| Previous-name suffix | Records |
|---|---:|
| `Private Limited` | 42 |
| `Pvt Ltd` | 35 |
| `Limited` | 13 |

- Previous names contain no parentheses or other punctuation.
- Four previous names are each shared by two different companies:

| Previous name | Current companies using it |
|---|---|
| `Lotusfield Healthcare Pvt Ltd` | Tarangini Foods Private Limited (`U95186RJ1992PTC115207`, Rajasthan, Active); Udayan Packaging Private Limited (`U60065GJ2012PTC149868`, Gujarat, Under Liquidation) |
| `Indrayani Healthcare Private Limited` | Jaldhara Trading Private Limited (`U24017WB2005PTC127948`, West Bengal, Active); Rangoliya Chemicals Private Limited (`U28050GJ2000PTC178227`, Gujarat, Under Liquidation) |
| `Rangoliya Steels Private Limited` | Bluepeak Packaging India Private Limited (`U49853GJ1988PTC142196`, Gujarat, Active); Lotusfield Agro Private Limited (`U15726GJ2024PTC157266`, Gujarat, Under Liquidation) |
| `Aarohan Foods Pvt Ltd` | Yashodeep Foods India Private Limited (`U86370TN2015PTC152471`, Tamil Nadu, Active); Parvatiya Packaging India Private Limited (`U96869UP1985PTC178638`, Uttar Pradesh, Active) |

**Critical overlap findings:**

- **30** previous-name entries are exactly the current name of at least one other record.
- **46** previous-name entries share a “core name” with a current company once legal suffixes and `India` / `(India)` are ignored.

Example: `Udayan Healthcare Limited` is the current name of two companies, but it is also the previous name of Vasundhra Packaging Limited.

## 5. State and status formats

### States

`state` contains full, Title Case state names only. There are **10 distinct values**, summing to 600:

| State | Records |
|---|---:|
| Uttar Pradesh | 70 |
| Delhi | 70 |
| Gujarat | 67 |
| Rajasthan | 65 |
| Karnataka | 62 |
| Maharashtra | 60 |
| West Bengal | 57 |
| Tamil Nadu | 52 |
| Kerala | 52 |
| Telangana | 45 |

There are no state codes, trailing spaces, or casing variants in this column. The embedded CIN code for Telangana is `TG`.

### Statuses

`status` contains four exact Title Case labels, summing to 600:

| Status | Records | Share |
|---|---:|---:|
| Active | 339 | 56.5% |
| Amalgamated | 91 | 15.2% |
| Strike Off | 85 | 14.2% |
| Under Liquidation | 85 | 14.2% |

There are no blank, lowercase, or alternate spellings. Filter options should still be derived from the loaded data rather than hard-coded unnecessarily.

## 6. Missing, inconsistent, and unusual values

### Clean aspects

- Only `old_name` is missing: **510 blanks**. Every other field is populated in all 600 rows.
- No leading/trailing whitespace, double spaces, tabs, or non-ASCII characters.
- No invalid or future dates. `incorporated` spans **1985-01-05 to 2024-12-17**, with 584 distinct dates; 16 dates occur twice.
- All capital values are positive whole numbers, from **200,000 to 49,900,000**, all multiples of 100,000, with 346 distinct values.
- No exact duplicate rows and no duplicate CINs.
- No name or previous name contains digits.

### Unusual traits to design around

1. **Different legal abbreviation styles**
   - Current: `Manthan Logistics Private Limited`
   - Previous: `Everline Foods Pvt Ltd`
   - A search for `Everline Foods Private Limited` should ideally still find the previous name `Everline Foods Pvt Ltd`.

2. **Parentheses in exactly 20 current names**
   - Every one contains `(India)`.
   - Examples:
     - `Tarangini Chemicals (India) Private Limited` — `U63994GJ2001PTC120139` (Gujarat, Active) and `U73577KL2009PTC120961` (Kerala, Active)
     - `Girnar Infra (India) Limited` — `U75355DL2019PLC103562` (Delhi, Active)
     - `Westbrooke Foods (India) Private Limited` — `U70390KA1988PTC163979` (Karnataka, Amalgamated)
   - Searching without parentheses should still match.

3. **Small, highly repetitive vocabulary**
   - All current and previous names are built from **37 core words**: 25 brand-like words and 12 industry words.
   - This is clearly synthetic/combinatorial data, so many names look alike. Ranking must therefore be strict about exact matches.

4. **All CINs start with `U`**
   - No `L` values in this file, although the validator should allow both.

5. **No column defines legal status history**
   - `old_name` is just a string. It is not linked to a CIN, date, or status event, so we should not invent a rename history or timeline beyond what the CSV states.

## 7. Duplicate and near-duplicate records

| Check | Finding |
|---|---|
| Duplicate CINs | **0** |
| Exact duplicate rows | **0** |
| Unique current names | **424** of 600 |
| Names repeated | **132 names**, covering **308 records** |
| Repeated-name frequency | 100 names ×2; 24 ×3; 4 ×4; 4 ×5 |
| Names appearing in more than one state | 119 names, 281 records |
| Repeated name + state combinations | 28 groups, 57 records |
| Repeated name + state + status combinations | 8 groups, 16 records |
| Repeated name + state + incorporated date | **0** |
| Core-name groups after removing legal suffix and trailing `India` | 260 groups; 177 repeated groups covering 517 records |
| Largest core groups | 7 records each: `Manthan Logistics` and `Yashodeep Agro` |

The four names appearing five times are:

- `Manthan Logistics Private Limited`
- `Kaveriya Trading Private Limited`
- `Devgiri Chemicals Private Limited`
- `Vasundhra Chemicals Private Limited`

### Two kinds of near-duplicates

**1. Legal-wrapper variants**

These share a core name:

- `Tarangini Chemicals Limited`
- `Tarangini Chemicals Private Limited`
- `Tarangini Chemicals (India) Private Limited`

**2. `(India)` versus `India`**

These are different raw names but become identical after punctuation normalization:

- `Indrayani Packaging (India) Private Limited` — `U89691DL2001PTC106302` (Delhi, Active)
- `Indrayani Packaging India Private Limited` — `U80723TN2002PTC165623` (Tamil Nadu, Active)

There are **7 such normalized-name collision groups**. Exact-name groups drop from 424 to 417 after punctuation/case normalization.

**Design consequence:** Result cards and the drawer must expose enough real fields to distinguish records: current name, CIN, state, status, incorporation date, paid-up capital, and previous name when present. Never merge records by name.

## 8. Difficult search cases using actual records

All records below are from the CSV. Search strings described as “typo test” are illustrative user mistakes; the returned companies are real rows.

1. **Same current name, five different companies**

   Search `Manthan Logistics Private Limited`:

   - `U16488TG1997PTC100685` — Telangana, Active; previous `Harbourly Electricals Private Limited`
   - `U41667KA1994PTC104110` — Karnataka, Active
   - `U36240MH2012PTC125756` — Maharashtra, Amalgamated
   - `U10578RJ2006PTC147813` — Rajasthan, Active
   - `U98736TG2000PTC157129` — Telangana, Active; previous `Harbourly Trading Pvt Ltd`

   All five must appear, with distinguishing details. Two of them share name, state, and status, so CIN, incorporation date, capital, and previous name matter.

2. **Previous name equals another company’s current name**

   Search `Udayan Healthcare Limited`:

   - Current-name matches:
     - `U42279DL2015PLC104384` — Delhi, Active
     - `U36867UP2001PLC136990` — Uttar Pradesh, Active
   - Previous-name match:
     - `U86586MH2014PLC102740` — **Vasundhra Packaging Limited**, Maharashtra, Under Liquidation; previous name `Udayan Healthcare Limited`

   The two current-name matches should rank above the renamed company, and the card should explicitly say it matched a previous name.

3. **Previous-name-only search**

   Search `Everline Foods Pvt Ltd`:

   - Result: `U91543WB1991PTC100411` — Quillon Agro India Private Limited, West Bengal, Active
   - Previous name: `Everline Foods Pvt Ltd`

   The same record should be returned for `Everline Foods Private Limited` once `Pvt Ltd` and `Private Limited` are normalized.

4. **Punctuation tolerance**

   Search `Tarangini Chemicals India Private Limited` without parentheses. The exact normalized matches are:

   - `U63994GJ2001PTC120139` — Tarangini Chemicals (India) Private Limited, Gujarat, Active
   - `U73577KL2009PTC120961` — Tarangini Chemicals (India) Private Limited, Kerala, Active

   They should be followed by the core-name matches:

   - `U78103KL2005PLC104247` — Tarangini Chemicals Limited, Kerala, Active
   - `U77309DL1993PLC147676` — Tarangini Chemicals Limited, Delhi, Active
   - `U35068KA2008PTC180282` — Tarangini Chemicals Private Limited, Karnataka, Under Liquidation

   A raw Fuse search alone handled the parentheses poorly and ranked unrelated names too high until the query was normalized.

5. **Abbreviation and legal suffix matter**

   Query `Manthan Logistics Pvt Ltd` should map to the five `Manthan Logistics Private Limited` companies first, then the core variants:

   - `U42931RJ2008PTC175761` — Manthan Logistics India Private Limited, Rajasthan, Amalgamated
   - `U10105KL2018PLC137675` — Manthan Logistics Limited, Kerala, Amalgamated

   A query for the exact legal name `Manthan Logistics Limited` must put `U10105KL2018PLC137675` first.

   Pure Fuse scored `Limited` above `Private Limited` simply because the field was shorter; explicit ranking rules fix that.

6. **Typos and incomplete brand names (typo tests)**

   - `Chandka Textles` should return the five Chandika Textiles records, including:
     - `U48131KA2018PTC181652` — Chandika Textiles Private Limited, Karnataka, Active
     - `U39395MH1999PTC101781` — Chandika Textiles India Private Limited, Maharashtra, Active
   - `Qilon Steels` should return the six Quillon Steels records, including `U18067UP2010PTC145758` — Quillon Steels Private Limited, Uttar Pradesh, Active.
   - `Sahaydri` / `Sahayadri` should return the 24 Sahyadriya records, including `U77904TG2017PTC148772` — Sahyadriya Healthcare Private Limited, Telangana, Active.
   - `Everlyne Foods` should return `U91543WB1991PTC100411` (Quillon Agro India Private Limited) through its previous name.

   Pure Fuse missed `Qilon` at a strict threshold, while a loose threshold pulled in many irrelevant records. A two-stage fuzzy approach is needed.

7. **Current-name versus previous-name token**

   Search `Harbourly`:

   - 27 records contain `Harbourly` in their current name, e.g. `U34882MH2008PTC103151` — Harbourly Software India Private Limited, Maharashtra, Active.
   - 7 records contain it only in their previous name, e.g. `U21877DL1996PLC154115` — Nilgirica Textiles Limited, Delhi, Active; previous name `Harbourly Infra Limited`.
   - Total: 34 records.

   Current-name matches should rank above previous-name-only matches.

8. **Exact and partial CIN searches**

   | Query | Matches | Example |
   |---|---:|---|
   | `U16488-TG-1997-PTC-100685` | 1 | Exact `U16488TG1997PTC100685` |
   | `100685` | 1 | Last six digits of the same CIN |
   | `U16488` | 1 | Prefix match |
   | `PTC100` | 7 | Includes `U63241UP2023PTC100000`, `U63583TN2003PTC100274` |
   | `TG1997` | 4 | Includes `U16488TG1997PTC100685` and `U84345TG1997PLC146306` |
   | `1997` | 23 | Broad year fragment |

   CIN matching should be case-insensitive, punctuation-insensitive, and purely textual: exact → prefix → contained substring. It should not be fuzzy-matched, because changing one digit identifies a different company.

9. **Combined filters**

   - `Manthan` + `Telangana` + `Active` → exactly 2 records:
     - `U16488TG1997PTC100685`
     - `U98736TG2000PTC157129`
   - `Trading` + `Maharashtra` + `Strike Off` → exactly 2 records:
     - `U34950MH2019PTC101370` — Kaveriya Trading Private Limited
     - `U94768MH1999PTC106713` — Orchidale Trading (India) Private Limited

   These show why name, CIN, state, status, and previous name must all be visible together.

## 9. Recommended fuzzy-search strategy and ranking logic

### Step 1 — Normalize once, in plain language

Normalization means cleaning both the company name and the user’s query in the same way before comparing them.

For each record, precompute:

- **Canonical current name:** lowercase, punctuation → spaces, `&` → `and`, collapse spaces, `pvt` → `private`, `ltd` → `limited`.
- **Canonical previous name:** same rules.
- **Core name:** remove the trailing legal suffix (`private limited` or `limited`), then remove a trailing `india`. This makes `(India)` and `India` equivalent.
- **Compact CIN:** uppercase, remove spaces/hyphens/punctuation.

Examples:

| Original | Canonical | Core |
|---|---|---|
| `Tarangini Chemicals (India) Private Limited` | `tarangini chemicals india private limited` | `tarangini chemicals` |
| `Everline Foods Pvt Ltd` | `everline foods private limited` | `everline foods` |
| `Manthan Logistics India Private Limited` | `manthan logistics india private limited` | `manthan logistics` |

Keep the original strings untouched for display and highlighting.

### Step 2 — Choose the search path

**A. CIN path**

If the compacted query contains digits, treat it as a company-number search. This is safe for this dataset because no name contains a digit.

- Compact the query: `U16488-TG-1997-PTC-100685` → `U16488TG1997PTC100685`.
- Match exact, then prefix, then substring.
- No fuzzy matching.
- If a CIN query returns nothing, show a targeted “No company number matches this” message.

**B. Name path**

If the query contains only legal filler such as `ltd`, `pvt ltd`, or `India`, do not return all 600 records. Show a helpful prompt: “Enter a company name or CIN.”

Otherwise, use this priority ladder:

| Priority | Match type | Example |
|---:|---|---|
| 1 | Exact canonical current name | `Manthan Logistics Pvt Ltd` → five `Manthan Logistics Private Limited` rows |
| 2 | Exact canonical previous name | `Everline Foods Pvt Ltd` → Quillon Agro India Private Limited |
| 3 | Exact core current name | `Tarangini Chemicals` → all five core variants |
| 4 | Exact core previous name | `Everline Foods` → Quillon Agro India Private Limited |
| 5 | Current name starts with query | `Harbourly` → 27 current-name rows |
| 6 | Previous name starts with query | `Harbourly` → 7 previous-name-only rows |
| 7 | All query words appear in current name | `Trading` |
| 8 | All query words appear in previous name | Words appearing only in old names |
| 9 | Fuzzy fallback | Typos, extra letters, missing letters |

**If any direct match exists, return the direct matches only.** This keeps exact searches clean. For example, once `Tarangini Chemicals India Private Limited` matches two exact names and three core names, there is no reason to append loosely similar companies.

### Step 3 — Use Fuse only as the fuzzy fallback

When no direct tier matches:

1. Search a Fuse index built once over canonical current and previous names.
2. Use Fuse to retrieve candidates and provide typo tolerance.
3. Rerank candidates by **token coverage**:
   - Split query and candidate names into words.
   - Each meaningful query word must have a close matching word in the name, using edit similarity.
   - Rank by the average similarity of matched words.
   - Current-name matches get a small edge over previous-name matches on ties.
4. Discard candidates below the similarity gate.

Starting Fuse settings, validated with a throwaway probe against this CSV:

- Keys: canonical current name weight `0.65`, canonical previous name weight `0.35`
- `threshold: 0.4` for candidate recall
- `ignoreLocation: true`
- `minMatchCharLength: 2`
- `includeScore: true`, `includeMatches: true`

The extra token-coverage step matters because a whole-string Fuse score can prefer:
- a shorter unrelated name,
- a company that shares only one common word like `Foods`,
- or hundreds of weak candidates after a long query.

### Step 4 — Tie-breakers and filters

- Apply state and status filters as an **AND** after query matching, so changing a filter never changes exact matches into fuzzy matches.
- If filters remove everything, show “No companies match all selected filters” with a **Clear filters** action.
- Within the same match tier, break ties in this order:
  1. Status priority: Active → Amalgamated → Under Liquidation → Strike Off
  2. Most recently incorporated
  3. Current name A–Z
  4. Company number A–Z

Status priority is only a tie-breaker; it must never let an Active company beat a better text match.

For an empty query, show the browsable directory: all 600 records, Active first, then name A–Z, with filters available.

### Step 5 — Highlighting

The search result should return not just the company but also **where** it matched:

- current name,
- previous name,
- CIN digits.

Generate highlight ranges against the original display text, then wrap only the matched words in `<mark>`. For example, highlight `Tarangini`, `Chemicals`, `India`, `Private`, and `Limited` separately in `Tarangini Chemicals (India) Private Limited`, leaving the parentheses unstyled. If the match came from the previous name, highlight it there and label the card **“Matched previous name.”**

Never construct highlighted strings with `dangerouslySetInnerHTML`; render React spans so the data remains safely escaped.

### Edge-case behaviour

| Situation | Behaviour |
|---|---|
| Loading CSV | Show a skeleton results area; controls disabled or marked busy |
| CSV fetch or parse failure | Friendly error panel with Retry; never show fake data |
| Empty query | Browse all 600 companies, paginated |
| Punctuation-only query | Treat as empty query |
| Legal-word-only query | Show a guidance message |
| Overly long query | Show “Search is too long” validation |
| No name/CIN match | No-results panel with reset and suggestions |
| Filters remove all matches | Separate filtered-empty message with Clear filters |
| Valid CIN, no match | CIN-specific no-results message |

## 10. Proposed application architecture and folder structure

### Architecture in one paragraph

FileSure should be a **static single-page React application**. Vercel serves the built files; there is no server. On load, the browser fetches `/companies.csv`, PapaParse turns it into rows, and a pure data layer validates and normalizes it. A search engine built once from those 600 records performs ranking and filtering entirely in memory. React renders the hero, search controls, results, and drawer from that result set.

```text
companies.csv
   ↓ fetch
PapaParse
   ↓
Validation + normalization
   ↓
Precomputed fields + one Fuse index
   ↓
Pure search engine: CIN route / name tiers / fuzzy fallback / filters / highlight ranges
   ↓
React UI: results, cards, empty/error states, details drawer
```

Why this fits:
- 60 KB of CSV and 600 in-memory records are tiny for a browser.
- No backend, database, authentication, API keys, or environment variables are needed.
- Search can be immediate on every keystroke; no debounce is needed at this size, and debounce would only make it feel slower.
- Build the Fuse index once, not on every render.

### Proposed folder structure

```text
filesure/
├── public/
│   ├── companies.csv          # untouched source data served statically
│   └── favicon.svg
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles/
│   │   └── index.css          # Tailwind import + theme tokens
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── hero/
│   │   │   ├── Hero.jsx
│   │   │   └── DataOrb.jsx    # CSS-only 3D decorative element
│   │   ├── search/
│   │   │   ├── SearchBar.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   └── ActiveFilters.jsx
│   │   ├── results/
│   │   │   ├── ResultsSection.jsx
│   │   │   ├── CompanyCard.jsx
│   │   │   └── ResultsStates.jsx
│   │   ├── details/
│   │   │   └── CompanyDrawer.jsx
│   │   └── ui/
│   │       ├── Highlight.jsx
│   │       ├── StatusBadge.jsx
│   │       ├── CopyButton.jsx
│   │       └── Skeleton.jsx
│   ├── hooks/
│   │   ├── useCompanies.js    # loading / error / parsed records
│   │   └── useCompanySearch.js
│   └── lib/
│       ├── csv.js             # PapaParse + schema validation
│       ├── normalize.js       # canonical names, core names, CIN cleanup
│       ├── search.js          # engine creation, ranking, filtering
│       ├── highlight.js       # ranges in original display strings
│       └── format.js          # INR, dates, labels
├── tests/
│   ├── csv.test.js
│   ├── normalize.test.js
│   ├── search.test.js
│   └── highlight.test.js
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

### Data loading and validation

- Keep the original CSV in `public/companies.csv`; it is copied into `dist` at build time.
- Fetch it as text and parse with PapaParse using headers.
- Parse values as strings first. Convert `paid_up_capital_inr` to a number and validate `incorporated` as ISO date only after parsing. Never apply numeric typing to `company_number`.
- Validate that all seven required columns exist and are named exactly. Missing columns produce a visible data error, not a blank page.
- Blank `old_name` becomes “no previous name,” not a displayed empty label.
- If individual rows are invalid, exclude them and expose a warning/count; if the dataset fails to load or parse, show Retry. For this CSV, the expected valid count is 600.
- Filter dropdown options are generated from the loaded dataset.

### Pure logic first

The parser, normalizer, ranking engine, and highlighter should be plain JavaScript modules with no React imports. That makes them easy to test with Vitest and easy to explain in an interview: the UI asks the engine a question, and the engine returns ranked rows plus match metadata.

### Visual and UI direction

- **Palette:** deep navy `#0A1F33` for hero/ink, forest green `#14532D` for primary actions and accents, warm off-white `#F7F3EA` for the page, soft paper `#FFFDF8` for cards, muted slate for secondary text, and subtle warm borders. Highlighted text uses a light sage tint with dark green text. No rainbow dashboard colors, no heavy gradients.
- **Typography:** `Fraunces` for editorial display headings, `Manrope` for UI/body text, and system monospace for CINs. Self-host fonts via `@fontsource` packages so the app does not depend on an external font request.
- **Hero:** editorial headline and search on the left; a CSS-only 3D “connected company data” piece on the right. It will use layered DOM/SVG nodes on an isometric plane with `perspective` and `transform-style: preserve-3d`, slow rotation, and forest/navy translucent surfaces. It is decorative (`aria-hidden="true"`), contains no fabricated company data, and uses only transform/opacity animations. No Three.js or WebGL bundle.
- **Search area:** large, clear search input; state and status selects with visible labels; active-filter chips; result count announced politely. On mobile, controls stack cleanly, and the hero appears above or compactly alongside the search without pushing results far down.
- **Company cards:** current name with highlighting; status badge with icon and text; CIN in monospace with a copy button; state, incorporation date, and paid-up capital formatted in Indian numbering (`₹4,29,00,000`); previous-name block only when present; clear “View details” action. If the match came from a previous name, show that explicitly.
- **Details drawer:** desktop right-side panel, mobile full-height sheet. Shows all seven source fields, with formatting only—no invented directors, addresses, sectors, websites, or history. The drawer traps focus, closes on Escape or overlay click, and restores focus to the triggering card.
- **Results:** show a manageable first page (for example, 12 cards) with a “Show more” control rather than rendering hundreds of cards at once. Reset visible count when the query or filters change.
- **Microinteractions:** subtle hover lift on cards, smooth drawer entrance, copy confirmation, and focus transitions. Avoid re-animating the entire list on every keystroke.
- **Reduced motion:** CSS `prefers-reduced-motion: reduce` freezes the hero animation and removes nonessential transitions. The 3D piece becomes a static illustration, and the app remains fully usable.
- **Accessibility:** semantic landmarks, labelled controls, keyboard-operable cards/buttons, visible focus rings, text labels alongside status colors, `aria-live` result counts, and tested contrast.

### Testing plan with Vitest

Tests should run against the actual CSV as well as small targeted fixtures:

- **Parser:** 600 rows, exact headers, blank `old_name` handling, missing-column error, malformed-row handling.
- **Normalization:** case, parentheses, `(India)` versus `India`, `Pvt Ltd` ↔ `Private Limited`, core names, CIN cleanup.
- **Search/ranking regression tests using the real cases above:**
  - `Tarangini Chemicals India Private Limited` → two exact `(India)` records, then the three core variants.
  - `Manthan Logistics Pvt Ltd` → five exact `Private Limited` records, then two core variants.
  - `Manthan Logistics Limited` → `U10105KL2018PLC137675` first.
  - `Everline Foods Pvt Ltd` and `Everline Foods Private Limited` → `U91543WB1991PTC100411`.
  - `Udayan Healthcare Limited` → two current matches before the previous-name match.
  - `Chandka Textles`, `Qilon Steels`, `Sahaydri`, `Everlyne Foods`, and `Harbourly` → correct top groups and current-before-previous ordering.
  - `100685`, `PTC100`, `TG1997` → correct CIN counts.
  - Empty, generic-only, punctuation-only, no-result, and combined-filter cases.
- **Highlighting:** ranges map back to the original text, including parentheses and `Pvt Ltd` abbreviations; previous-name matches highlight the previous-name field.
- **Manual UI QA checklist:** keyboard-only search → filter → open drawer → Escape → focus restored; 360 px and 390 px mobile widths; reduced-motion mode; loading, fetch-error, and empty-filter states.

Vitest can cover all pure logic without extra tooling. If you want drawer focus and keyboard behaviour automated as well, I’d recommend adding `jsdom` and React Testing Library as dev-only test dependencies; otherwise I’ll verify those interactions manually.

### Git and deployment

- The folder is not currently a Git repository. After approval, initialise Git and commit in phases.
- `.gitignore` should exclude `node_modules`, `dist`, local environment files, and the unrelated `organize-log.csv`. Do not bundle `organize-log.csv` or `analyze-csv.js` into the app.
- Vercel setup: import the GitHub repository, use the Vite preset, build with `npm run build`, output `dist`. No server, rewrites, or environment variables are needed for the core app.
- I’d avoid extra libraries such as a router, Redux, Three.js, or an animation framework. The one optional enhancement worth considering is syncing `q`, `state`, and `status` to URL query parameters using native `URLSearchParams`, so searches are shareable and survive refresh.

### Suggested build phases after approval

1. Scaffold Vite + React + Tailwind, add the data layer, and write parser/formatting tests.
2. Build normalization, search, ranking, filtering, and highlighting modules with the regression cases above.
3. Build the design system, hero, search controls, result cards, and responsive layout.
4. Add the details drawer, loading/error/empty states, accessibility, reduced-motion support, and microinteractions.
5. Run full QA, write the README, and deploy to Vercel.

---

**Decisions to confirm before I start coding**

1. Approve the CSV interpretation and the proposed search/ranking strategy.
2. Approve the empty-query behaviour: browse all 600 companies, sorted Active first.
3. Approve the CSS-only 3D hero approach rather than WebGL/Three.js.

No application code has been written. I’m waiting for your approval before beginning Phase 1.

* * *

**ChatGPT:**

This is a very good inspection report. Chat 2 has done the right first step: inspected the data, identified difficult search cases, and proposed an architecture before coding.

**My recommendation: approve the overall architecture, with three refinements before implementation.**

## 1. Decisions

| Decision | My recommendation |
| --- | --- |
| CSV interpretation and search strategy | (Approve) |
| Empty search shows all 600 companies | (Approve) |
| CSS-only 3D hero, no Three.js | (Approve) |

## 2. Three refinements I want

**A. Do not automatically show 600 results at once.**

Show a directory overview with the total count and the first 12 records. Use pagination or Show More. This keeps the page clean and fast.

**B. Be careful with fuzzy search.**

The report identifies an important issue: many company names share common words. We should avoid returning irrelevant companies just because they contain words like "Foods" or "Trading".

Test the fuzzy-search threshold against the actual difficult examples before finalising it.

**C. Make the 3D design premium, not distracting.**

The CSS-only 3D hero is a good choice. Give it depth, subtle movement and connected geometric elements. Keep the actual search interface immediately accessible.

## 3. Send this approval to Chat 2

I approve the CSV interpretation, proposed architecture, and overall search strategy.

Also approve:
1. Empty search displays the company directory, with Active companies first and the rest sorted alphabetically.
2. Use CSS-only 3D animation for the hero, without Three.js or WebGL.
3. Initially display 12 company cards, with a Show More option.
4. Keep the implementation frontend-only as planned.

Before finalising fuzzy search, validate it against the difficult examples in your report. Avoid weak matches based only on common words. Exact current-name and previous-name matches must always take priority over fuzzy matches.

A few additional requirements:
- Make the UI exceptionally polished and responsive.
- Keep the search bar prominent and accessible without scrolling.
- Ensure all 600 records can be accessed.
- Use only actual CSV data.
- Make the details drawer keyboard accessible.
- Add automated tests for the important search cases.
- Do not include organize-log.csv or analyze-csv.js in the application or public repository.
- Keep the code modular and beginner-friendly so I can explain it in a live interview.

Start Phase 1 only. After completing it, report the files created, dependencies installed, tests run, and any issues. Do not move to Phase 2 until I review the result.

## 4. Our development process

1. **Phase 1 — Foundation**
  Vite, React, Tailwind, CSV loading and data validation.
2. **Phase 2 — Search engine**
  Normalization, CIN matching, fuzzy search, ranking and filters.
3. **Phase 3 — Premium UI**
  3D hero, search interface, company cards and responsive design.
4. **Phase 4 — Details and polish**
  Drawer, animations, accessibility and error states.
5. **Phase 5 — Testing and deployment**
  Regression tests, README, GitHub and Vercel.

**Important:** Keep both AI conversations genuine and unedited for the assignment's `ai-chats/` requirement. We should also preserve an actual AI mistake and its correction if one occurs during development—not manufacture one.

Bring me Chat 2's Phase 1 report before proceeding. We'll review it together.

* * *

**You:**

# Phase 1 complete — Data foundation

Phase 1 is implemented and committed. I have **not** started Phase 2: there is no search bar, fuzzy ranking, 3D hero, result cards, or details drawer yet.

## What works

- Loads `public/companies.csv` and validates every row.
- Confirms **600 valid records**, **0 rejected rows**, **10 states**, **4 statuses**, and **90 previous names**.
- Converts blank `old_name` values to `null`.
- Formats INR using Indian grouping, e.g. `₹4,29,00,000`.
- Formats dates in UTC, avoiding timezone shifts.
- Shows polished **loading**, **error with working Retry**, and **verified** states.
- Previews the first three real CSV records with formatted data.
- Responsive from 320 px mobile through 1440 px desktop, with reduced-motion support.
- Self-hosts Fraunces and Manrope fonts.

## Files created

**Project and configuration**
- `package.json`, `package-lock.json`
- `vite.config.js`
- `.oxlintrc.json`
- `.gitignore`
- `index.html`
- `README.md`

**Public assets**
- `public/companies.csv` — moved unchanged from the project root; SHA-256 remains `fad7d590…2e09`
- `public/favicon.svg`

**Application**
- `src/main.jsx`
- `src/App.jsx`
- `src/styles/index.css`
- `src/hooks/useCompanies.js`
- `src/lib/constants.js`
- `src/lib/csv.js`
- `src/lib/format.js`
- `src/components/layout/Brand.jsx`
- `src/components/layout/SiteHeader.jsx`
- `src/components/foundation/DataReadiness.jsx`
- `src/components/foundation/RecordPreview.jsx`
- `src/components/ui/StatusBadge.jsx`

**Tests**
- `tests/csv.test.js`
- `tests/format.test.js`

## Dependencies installed

**Runtime**
- `react` 19.3.1
- `react-dom` 19.3.1
- `papaparse` 5.7.2
- `fuse.js` 7.5.0 — installed for Phase 2, not used yet
- `lucide-react` 1.96.0
- `@fontsource-variable/fraunces` 6.0.0
- `@fontsource-variable/manrope` 6.0.0

**Development**
- `vite` 8.4.6
- `@vitejs/plugin-react` 6.4.0
- `tailwindcss` 4.3.5
- `@tailwindcss/vite` 4.3.5
- `vitest` 5.1.2
- `oxlint` 1.99.0

`npm install` reported **113 packages installed, 0 vulnerabilities**.

## Checks and tests

| Check | Result |
|---|---|
| `npm test` | **23 passed** across 2 test files |
| `npm run lint` | Clean |
| `npm run build` | Successful |
| Production preview | CSV fetched with HTTP 200; no console errors |
| `dist/companies.csv` | SHA-256 matches the source CSV |
| Responsive checks | 1440, 1280, 768, 390, and 320 px: no horizontal overflow |
| Loading → success | Verified |
| HTTP 500 → Try again → success | Verified |
| Reduced motion | Spinner animation collapses to `0.00001s` |

Parser tests cover the real 600-row dataset, exact state/status counts, real sample records, blank old-name handling, BOM/CRLF input, fatal file errors, and row-level warnings for bad CINs, duplicate CINs, impossible dates, invalid capital, unknown statuses, missing fields, and extra/missing commas.

## Issues encountered and resolved

- PapaParse reports rows with the wrong number of commas as `FieldMismatch` errors. I separated those from structural errors such as unclosed quotes:
  - Structural errors stop the import.
  - Rows with missing/extra commas are skipped and reported in `warnings` while valid rows still load.
- The browser preview available during testing was 1000 px wide, so I used a temporary headless Chrome check outside the project to validate 1440/1280/768/390/320 px layouts and the loading/error/retry flows.

No unresolved issues remain.

## Repository state

- Git initialized locally on `main`.
- Commit: `914a8ad chore: build FileSure Phase 1 data foundation`
- `organize-log.csv` and `analyze-csv.js` remain untouched, are listed in `.gitignore`, and are absent from the commit, app bundle, and `dist`.
- No GitHub remote or Vercel deployment has been created yet.

Run `npm run dev` to review the result.

**Ready for your review — I will wait for approval before starting Phase 2.**

* * *

**ChatGPT:**

(Phase 1 approved)

I've reviewed the implementation report. **Phase 1 looks good, and I approve moving to Phase 2.**

The strongest parts are:

- All 600 actual records validated successfully.
- Original CSV preserved unchanged.
- Data loading, retry and error handling implemented.
- INR and date formatting handled correctly.
- 23 tests passed, lint clean and production build successful.
- Unrelated personal files excluded from the project.

One important decision: keep Phase 1's data foundation stable. Phase 2 should build on top of it rather than unnecessarily rewriting working code.

## Phase 2 — Search engine

Send this to Chat 2:

Phase 1 reviewed and approved. Start Phase 2: implement the complete FileSure search engine.

Do not start Phase 3 or build the UI yet.

### Objective

Build a reliable, independently testable search engine using the existing 600 validated company records.

### Requirements

1. Normalize current and previous names:
   - Case-insensitive matching.
   - Ignore punctuation and extra spaces.
   - Normalize `Pvt Ltd` and `Private Limited`.
   - Handle `(India)` versus `India`.
   - Preserve original values for display.

2. Implement CIN search:
   - Exact match.
   - Prefix match.
   - Partial substring match.
   - Ignore spaces, hyphens and punctuation.
   - Never fuzzy-match CIN digits.

3. Implement name-search ranking:
   - Exact canonical current name.
   - Exact canonical previous name.
   - Exact core current name.
   - Exact core previous name.
   - Current-name prefix.
   - Previous-name prefix.
   - Token-based direct matches.
   - Fuzzy fallback using Fuse.js.

4. Important ranking rules:
   - Current-name matches must rank above previous-name-only matches.
   - Exact matches must always beat fuzzy matches.
   - Do not allow common words such as Foods, Trading or Chemicals to generate large numbers of weak matches.
   - Duplicate company names must never be merged.
   - Keep all matching records where appropriate.
   - Apply state and status filters together using AND logic.
   - Use status and incorporation date only as tie-breakers, never above match relevance.

5. Return structured search results containing:
   - Company record.
   - Match type.
   - Matched field.
   - Match score or relevance tier.
   - Information needed for highlighting.

### Mandatory regression tests

Use the actual CSV records and verify:

- `Manthan Logistics Private Limited`
- `Manthan Logistics Pvt Ltd`
- `Manthan Logistics Limited`
- `Everline Foods Pvt Ltd`
- `Everline Foods Private Limited`
- `Udayan Healthcare Limited`
- `Tarangini Chemicals India Private Limited`
- `Chandka Textles`
- `Qilon Steels`
- `Sahaydri`
- `Everlyne Foods`
- `Harbourly`
- `100685`
- `U16488-TG-1997-PTC-100685`
- `PTC100`
- `TG1997`

Also test:
- Empty and whitespace-only searches.
- Punctuation-only input.
- Legal-word-only input.
- Very long queries.
- No-result queries.
- Combined state and status filters.
- Duplicate current names and previous/current name overlaps.

Use the exact expected record counts and CINs from the CSV inspection report where applicable. Do not make tests pass by weakening matching thresholds.

### Engineering requirements

- Keep search logic separate from React components.
- Build the Fuse index once, not on every search.
- Avoid unnecessary dependencies.
- Do not modify the CSV.
- Do not add fabricated company records.
- Keep functions readable and beginner-friendly.
- Add appropriate Vitest tests.

### Before finishing

Run:
- `npm test`
- `npm run lint`
- `npm run build`

Report:
1. Files created or modified.
2. Search architecture and ranking explanation.
3. Exact results of all regression tests.
4. Any false positives or false negatives discovered.
5. Build, lint and test results.

Stop after Phase 2 and wait for my approval. Do not build the UI yet.

## What happens after Phase 2?

1. **Phase 2:** Search engine and ranking logic.
2. **Phase 3:** Premium UI, 3D hero, search interface and company cards.
3. **Phase 4:** Details drawer, animations, responsive polish and accessibility.
4. **Phase 5:** Final QA, README, GitHub and Vercel deployment.

**My priority for Phase 2:** Search accuracy. A beautiful interface is useless if searching `Qilon Steels` cannot find the correct company. Let's get the engine right first.

* * *

**You:**

# Phase 2 report — Search engine

Phase 2 is complete and verified against the real 600-record dataset. No Phase 3 or UI work was started: `App.jsx`, components, and hooks are unchanged. The changes are **uncommitted** for review.

CSV unchanged: `fad7d590ec092e0fd3c67a2cd499b39f7e7a84906cfc5357fde6277b1a572e09`.

## 1. Files created and modified

| Status | File | Purpose |
|---|---|---|
| Created | `src/lib/normalize.js` | Name tokenization, canonical/core names, CIN normalization, search profiles |
| Created | `src/lib/highlight.js` | Converts match positions into ranges against original display text |
| Created | `src/lib/ranking.js` | Relevance tiers, Damerau–Levenshtein similarity, fuzzy scoring, tie-breakers |
| Created | `src/lib/search.js` | `createSearchEngine`, routing, direct matching, CIN search, fuzzy fallback, filters |
| Created | `tests/normalize.test.js` | Normalization and profile unit tests |
| Created | `tests/highlight.test.js` | Highlight range unit tests |
| Created | `tests/ranking.test.js` | Ranking, fuzzy word scoring, and comparator unit tests |
| Created | `tests/search.test.js` | Regression tests against the actual CSV |
| Modified | `README.md` | Documents Phase 2 status, API, normalization, ranking, fuzzy logic, and tests |

No new dependencies. `package.json`, lockfile, Phase 1 tests, UI components, and `.gitignore` are unchanged. `organize-log.csv` and `analyze-csv.js` remain untouched and ignored.

## 2. Architecture and ranking

### Search flow

```text
createSearchEngine(companies)
  ├─ validates the array
  ├─ builds normalized current/previous CIN and name profiles once
  └─ builds one Fuse.js index once

engine.search(rawQuery, { state, status })
  ├─ trim query
  ├─ longer than 100 chars      → invalid / query-too-long
  ├─ no letter/number           → directory (all matching records)
  ├─ compact query has a digit  → CIN search (or cin-too-short guidance)
  ├─ only legal/geography words → guidance / generic-query
  ├─ direct name matches exist  → return direct matches only
  └─ otherwise                  → Fuse candidates → token-gated fuzzy rerank
```

Response shape:

```js
{
  query,            // trimmed input
  normalizedQuery,  // canonical name or compact CIN
  mode,             // directory | name | cin | guidance | invalid
  total,
  results: [{
    company,        // untouched validated CSV record
    matchType,
    matchedField,   // name | oldName | companyNumber | null
    tier,           // relevance tier; higher is better
    score,          // tie-break within tier
    matchIndex,     // CIN substring position, otherwise null
    highlight,      // { field, ranges: [{ start, end }] } or null
  }],
  notice,           // { code, message } or null
}
```

### Name normalization — `src/lib/normalize.js`

Original strings are never modified. Each name is stored as a profile containing the original text, display tokens with start/end positions, canonical tokens, and a core name.

- Lowercase; `&` → `and`; punctuation becomes a separator; extra spaces collapse.
- `Pvt` → `private`, `Ltd` → `limited`.
- `(India)` and `India` produce the same token.
- Core: removes trailing `private limited` or `limited`, then one trailing `india`.
- CIN: uppercase, remove everything except `A–Z` and `0–9`.

### Ranking ladder

| Tier | `matchType` | Meaning |
|---:|---|---|
| 1000 | `current-exact` | Canonical query equals current canonical name |
| 940 | `previous-exact` | Canonical query equals previous canonical name |
| 900 | `current-core-exact` | Core query equals current core |
| 860 | `previous-core-exact` | Core query equals previous core |
| 820 | `current-prefix` | Current canonical name starts with query |
| 780 | `previous-prefix` | Previous canonical name starts with query |
| 740 | `current-tokens` | Every canonical query word appears in current name |
| 700 | `previous-tokens` | Every canonical query word appears in previous name |
| below 700 | `current-fuzzy` / `previous-fuzzy` | Fuzzy fallback only; current gets a +20 tier bonus |
| 0 | `directory` | Empty/punctuation-only browsing |

CIN tiers: `cin-partial` 1000, `cin-prefix` 1050, `cin-exact` 1100.

A record with several qualifying matches keeps only its strongest tier. Tier always beats score, and every direct match beats every fuzzy match. Within equal strength, current-name matches rank above previous-name-only matches.

**Tie-breakers, applied only after tier and score:**

1. Status: Active → Amalgamated → Under Liquidation → Strike Off
2. Newest incorporation date first
3. Current name A–Z
4. Company number A–Z

CIN substring matches use an earlier position in the company number before the status tie-breaker. Empty searches use a separate directory order: **Active first, alphabetical by name, then all non-active records, alphabetical by name**, with company number breaking identical-name ties.

### Fuzzy fallback — `src/lib/ranking.js` and `src/lib/search.js`

Fuse runs only when there are zero direct matches. It uses canonical current names (weight 0.65) and previous names (0.35), threshold `0.4`, `ignoreLocation: true`, `minMatchCharLength: 2`. Fuse supplies candidates only; the engine reranks them:

- Query content words are compared with every word in a candidate name using Damerau–Levenshtein similarity.
- Every content word must reach similarity `0.68` (`0.80` for words of four letters or fewer).
- At least one query word must match a core word, so matching only `private` or `limited` can never qualify.
- Generic wrapper words (`private`, `limited`, `india`) and trailing one-letter legal typos (`ltdd`, `privat`, `limitd`, `p`) are excluded from the fuzzy query when real name words exist.
- Fuse is queried with the full canonical query, core query, and content-only tokens.
- Tier = `round(coverage × 600)` + `20` for a current-name match. Fuse’s own score adds less than 9 points and only orders candidates within the same tier.

This is why `Sahaydri` finds all 24 Sahyadriya records, while `xyzzy Foods` returns 0 and `Bluepeak Foodz` returns only the three Bluepeak Foods records.

### Filters

`state` and `status` combine with AND. Values are trimmed; `'all'`, empty strings, `null`, and non-string values leave that filter inactive. Filters apply to directory, direct name, fuzzy, and CIN results without reordering the remaining records.

## 3. Exact regression results

All results below were produced by `createSearchEngine` using the actual 600 CSV records. Multi-result CIN lists are the exact returned sets unless stated otherwise.

### Mandatory name regressions

**`Manthan Logistics Private Limited`** — `mode: name`, **7 results**, normalized to `manthan logistics private limited`:

- `current-exact` (1000): `U10578RJ2006PTC147813`, `U98736TG2000PTC157129`, `U16488TG1997PTC100685`, `U41667KA1994PTC104110`, `U36240MH2012PTC125756`
- `current-core-exact` (900): `U10105KL2018PLC137675`, `U42931RJ2008PTC175761`
- **`Manthan Logistics Pvt Ltd`** returns the identical 7 records in the identical order.
- Highlights cover `Manthan`, `Logistics`, `Private`, `Limited` for exact hits and `Manthan`, `Logistics` for core hits.

**`Manthan Logistics Limited`** — **7 results**:

- `current-exact` (1000): `U10105KL2018PLC137675` — first, even though it is Amalgamated.
- `current-core-exact` (900): `U10578RJ2006PTC147813`, `U98736TG2000PTC157129`, `U16488TG1997PTC100685`, `U41667KA1994PTC104110`, `U36240MH2012PTC125756`, `U42931RJ2008PTC175761`
- The four Active core matches rank below the Amalgamated exact match, confirming relevance beats status.

**`Everline Foods Pvt Ltd`** and **`Everline Foods Private Limited`** — **1 result each**, both normalized to `everline foods private limited`:

- `U91543WB1991PTC100411` — `previous-exact` (940)
- Current name: `Quillon Agro India Private Limited`; previous name: `Everline Foods Pvt Ltd`
- `matchedField: oldName`; highlights `Everline`, `Foods`, `Pvt`, `Ltd` on the original previous-name text.
- **`Everline Foods`** — 1 result, `previous-core-exact` (860), highlighting only `Everline`, `Foods`.

**`Udayan Healthcare Limited`** — **5 results**, in order:

| # | CIN | `matchType` | Tier | Status |
|---:|---|---|---:|---|
| 1 | `U42279DL2015PLC104384` | `current-exact` | 1000 | Active |
| 2 | `U36867UP2001PLC136990` | `current-exact` | 1000 | Active |
| 3 | `U86586MH2014PLC102740` | `previous-exact` | 940 | Under Liquidation |
| 4 | `U77644KL2022PTC152334` | `current-core-exact` | 900 | Active |
| 5 | `U31713TG2013PTC153841` | `current-core-exact` | 900 | Amalgamated |

The previous-exact match is `Vasundhra Packaging Limited` (old name `Udayan Healthcare Limited`) and still outranks both Active current-core matches.

**`Tarangini Chemicals India Private Limited`** — **5 results**; the `(India)` variant returns the identical list:

| # | CIN | `matchType` | Tier |
|---:|---|---|---:|
| 1 | `U73577KL2009PTC120961` | `current-exact` | 1000 |
| 2 | `U63994GJ2001PTC120139` | `current-exact` | 1000 |
| 3 | `U78103KL2005PLC104247` | `current-core-exact` | 900 |
| 4 | `U77309DL1993PLC147676` | `current-core-exact` | 900 |
| 5 | `U35068KA2008PTC180282` | `current-core-exact` | 900 |

The first result’s display name remains `Tarangini Chemicals (India) Private Limited`; highlights cover `Tarangini`, `Chemicals`, `India`, `Private`, `Limited`, with `India` highlighted inside the parentheses.

### Mandatory fuzzy regressions

**`Chandka Textles`** — **5 results**, all `current-fuzzy`, tier **545**, in order:

```text
U48131KA2018PTC181652  U64234WB1998PTC181515  U63241UP2023PTC100000
U39395MH1999PTC101781  U70567UP2022PTC176720
```

All are Chandika Textiles records; highlights are `Chandika` and `Textiles`.

**`Qilon Steels`** — **6 results**, all `current-fuzzy`, tier **534**, in order:

```text
U18067UP2010PTC145758  U45197TN1989PTC161513  U10262TG1989PTC179323
U59870MH2010PTC173295  U59293TG2008PTC131510  U96628UP2019PTC137401
```

All are Quillon Steels records; highlights are `Quillon` and `Steels`.

**`Sahaydri`** and **`Sahayadri`** — **24 results**: **22 `current-fuzzy`** (tier 440) + **2 `previous-fuzzy`** (tier 420):

- Previous-name-only CINs: `U15686MH2006PTC150827`, `U32547RJ2023PTC168911`
- Every result is a Sahyadriya record, and highlights cover `Sahyadriya` (on `name` or `oldName` accordingly).
- **`Sahaydriya`** (CSV spelling) returns the same exact 24-CIN set via **22 `current-prefix`** (820) + **2 `previous-prefix`** (780).

Exact 24-CIN set:

```text
U17981RJ2009PTC100822  U20696TG2013PTC100959  U77214RJ2016PTC104795
U16099UP1985PTC105343  U91852TN2008PTC110549  U29020RJ1998PTC111234
U80135RJ2020PTC126989  U49277UP1986PTC128222  U60537GJ1991PTC129866
U42179MH2013PTC131236  U58638TG1987PTC139867  U61927WB1987PTC143703
U77904TG2017PTC148772  U34473GJ1999PLC149457  U48161TG1999PTC154389
U68176GJ1988PTC156033  U33914MH2021PTC173158  U67253KL2000PLC174802
U15537DL2021PTC175350  U55246UP2014PLC177816  U72407GJ2001PTC178775
U81469RJ2021PTC179734  U15686MH2006PTC150827  U32547RJ2023PTC168911
```

**`Everlyne Foods`** — **1 result**: `U91543WB1991PTC100411`, `previous-fuzzy`, tier **563**, highlighted `Everline`, `Foods` on `oldName`.

The following all return that same single result as `previous-fuzzy`:

`Everlyne Foods Pvt Ltd`, `Everlyne Foods Private Limited`, `Everlyne Foods Pvt Ltdd`, `Everlyne Foods Ltdd`, `Everlyne Foods Privat Limited`, `Everlyne Foods P Ltd`.

**`Harbourly`** — **34 results**: **27 `current-prefix`** (820) followed by **7 `previous-prefix`** (780), all highlighting `Harbourly`.

Current-name CIN set (27):

```text
U53217MH1991PTC102603  U34882MH2008PTC103151  U38445UP2012PTC108220
U71593WB2006PTC111919  U35672MH2006PTC114659  U23118KA1990PLC114796
U38150KA2014PTC118495  U71546RJ2001PTC119180  U92234UP1995PLC119454
U53661WB1995PLC121783  U48034WB2011PTC125893  U30342KA2021PTC132606
U87942KA2007PLC135072  U13933MH1991PLC136168  U17836GJ2005PTC139045
U78609RJ2019PTC145210  U18082TG1996PTC147265  U42962DL1987PTC148087
U58912MH2009PLC150279  U51316GJ2005PLC151786  U90331WB2002PLC153978
U92036DL1992PTC159047  U26229MH2020PTC161787  U72119DL2022PTC162883
U39765UP1992PTC173021  U62416MH2003PTC176446  U56425UP2021PTC180145
```

Previous-name-only CIN set (7):

```text
U16488TG1997PTC100685  U21877DL1996PLC154115  U98736TG2000PTC157129
U45197TN1989PTC161513  U47388UP2007PTC163294  U80635KL2019PTC169733
U24342WB1990PLC180556
```

### Mandatory CIN regressions

| Query | Mode / total | Result |
|---|---|---|
| `100685` | `cin`, 1 | `U16488TG1997PTC100685`, `cin-partial` (1000), highlight offsets **15–21**, text `100685` |
| `U16488-TG-1997-PTC-100685` | `cin`, 1 | `U16488TG1997PTC100685`, `cin-exact` (1100), normalized to `U16488TG1997PTC100685`, full CIN highlighted |
| `PTC100` | `cin`, 7 | All `cin-partial` (1000), highlight `PTC100` |
| `TG1997` | `cin`, 4 | All `cin-partial` (1000), highlight `TG1997` |

- `PTC100` exact CIN set: `U16488TG1997PTC100685`, `U77625KA1992PTC100548`, `U91543WB1991PTC100411`, `U17981RJ2009PTC100822`, `U63241UP2023PTC100000`, `U20696TG2013PTC100959`, `U63583TN2003PTC100274`
- `TG1997` exact CIN set: `U16488TG1997PTC100685`, `U84345TG1997PLC146306`, `U57887TG1997PTC111782`, `U21607TG1997PTC132743`
- Lowercase, spaced, and punctuation variants such as `u16488-tg-1997-ptc-100685`, `  U16488 TG 1997 PTC 100685  `, and `U.16488/TG/1997/PTC/100685` all return the same exact CIN match.

### Other automated regression cases

| Query | Exact result |
|---|---|
| `Harbourly Electricals Private Limited` / `Harbourly Electricals Pvt Ltd` | 7, in order: `current-exact` `U78609RJ2019PTC145210`; `previous-exact` `U80635KL2019PTC169733`, `U16488TG1997PTC100685`; `current-core-exact` `U35672MH2006PTC114659`, `U51316GJ2005PLC151786`, `U53661WB1995PLC121783`; `previous-core-exact` `U24342WB1990PLC180556` |
| `Harbourly Electricals Limited` | 7 = 1 `current-exact` (`U51316GJ2005PLC151786`) + 1 `previous-exact` (`U24342WB1990PLC180556`) + 3 `current-core-exact` + 2 `previous-core-exact` |
| `Harbourly Electricals` | 7 = 4 `current-core-exact` + 3 `previous-core-exact` |
| `Udayan Textiles Private Limited` | 4, in order: `current-exact` `U84444MH1986PTC107261` (Strike Off); `previous-exact` `U56965RJ2019PTC139456` (Active); `current-core-exact` `U57887TG1997PTC111782`, `U52197KA2009PTC169048` |
| `Udayan Textiles` | 4 = 3 `current-core-exact` + 1 `previous-core-exact` |
| `Tarangini Chemicals Limited` | 5 = 2 `current-exact` (`U78103KL2005PLC104247`, `U77309DL1993PLC147676`) + 3 `current-core-exact` |
| `Tarangini Chemicals` | 5, all `current-core-exact` |
| `Udayan Healthcare Pvt Ltd` | 5, in order: `current-exact` `U77644KL2022PTC152334`, `U31713TG2013PTC153841`; `current-core-exact` `U42279DL2015PLC104384`, `U36867UP2001PLC136990`; `previous-core-exact` `U86586MH2014PLC102740` |
| `Manthan Logistics` | 7, all `current-core-exact`; all 7 CINs retained, none merged |
| `Foods` | 49 = 41 `current-tokens` + 8 `previous-tokens`; no fuzzy results |
| `Trading` | 55 = 48 `current-tokens` + 7 `previous-tokens`; no fuzzy results |
| `Chemicals` | 70 = 65 `current-tokens` + 5 `previous-tokens`; no fuzzy results |
| `Bluepeak Foodz` | 3, all `current-fuzzy`: `U73435TN2002PTC129729`, `U32942KA1989PTC168089`, `U15732RJ1988PTC160280` (the three Bluepeak Foods records only) |
| `Manthan Foodz` | 3 = 2 `current-fuzzy` + 1 `previous-fuzzy`: `U48518UP2016PTC119591`, `U68654KA1998PTC165486`, `U43087GJ2000PTC156444` |
| `Everline Foodz` | 1, `previous-fuzzy`: `U91543WB1991PTC100411` |
| `xyzzy Foods`, `Bluepeak Nothing` | 0 results |

**Tie-breaker checks for `Chemicals`:**

- All 65 `current-tokens` results precede all 5 `previous-tokens` results.
- Within `current-tokens`, status order is Active → Amalgamated → Under Liquidation → Strike Off.
- Within the same status, newer incorporation date comes first.
- `previous-tokens` order is Active, Active, Strike Off, Strike Off, Strike Off, newest first within each status group.

**Edge inputs:**

| Input | Result |
|---|---|
| `''`, spaces, `\t\n` | `directory`, 600 results — identical order |
| `---`, `...`, `()`, `@#$%` | `directory`, 600 results — identical to empty search |
| `ltd`, `Ltd.`, `LIMITED`, `pvt ltd`, `Pvt. Ltd.`, `Private Limited`, `India`, `private limited india` | `guidance`, 0, notice `generic-query` |
| 101+ characters (`'a'.repeat(101)`) | `invalid`, 0, notice `query-too-long` |
| Exactly 100 characters | `name`, 0, no notice |
| `xyzzy`, `zzzz qqqq`, `xyzzy Foods`, `Qqqq Steels`, `Bluepeak Nothing` | `name`, 0, no notice |
| `10068S`, `U16488-TG-1997-PTC-1OO685`, `1006855`, `Manthan 100685` | `cin`, 0 — no fuzzy CIN matching |
| `7`, `0` | `guidance`, 0, notice `cin-too-short` |
| `12` | `cin`, 128 `cin-partial`, every CIN contains `12` |
| `1997` | `cin`, 23 `cin-partial` |
| `U16488` | `cin`, 1 `cin-prefix` |

**Directory order:**

- First: `U67246MH2007PTC135483` — Aarohan Agro Private Limited, Active
- Last Active (result 339): `U67848KL2024PTC159732` — Zephyrus Steels Private Limited, Active
- First non-active (result 340): `U84883GJ2013PLC125071` — Aarohan Agro Limited, Strike Off
- Last overall: `U47141KL1986PTC118769` — Zephyrus Trading Private Limited, Strike Off
- Active group: 339 records, alphabetically sorted; remaining group: 261 records, alphabetically sorted.
- Identical names are ordered by CIN; all five `Manthan Logistics Private Limited` rows remain present in the directory.

**Dataset-wide check:**

- All **600** records are found by searching their own current name.
- All **90** records with a previous name are found by searching that previous name.
- All **600** exact CIN searches return exactly one `cin-exact` result for that record.
- Frozen sample records are not mutated, and repeated searches on the same engine return identical CIN order.

### Combined filters (AND)

| Query | Filters | Total | Returned CINs / notes |
|---|---|---:|---|
| `''` | Kerala + Active | 29 | exact subset of unfiltered directory, same order |
| `''` | Telangana + Strike Off | 9 | same |
| `''` | Kerala + Strike Off | 6 | same |
| `manthan` | Telangana + Active | 2 | `U98736TG2000PTC157129`, `U16488TG1997PTC100685` |
| `manthan` | Kerala + Active | 1 | `U70324KL1998PTC122057` — Manthan Infra Private Limited |
| `manthan` | Kerala + Amalgamated | 2 | `U10105KL2018PLC137675`, `U56060KL2000PTC130277` |
| `trading` | Maharashtra + Strike Off | 2 | `U34950MH2019PTC101370`, `U94768MH1999PTC106713` |
| `trading` | Maharashtra + Active | 0 | — |
| `trading` | Kerala + Strike Off | 1 | `U47141KL1986PTC118769` |
| `Sahaydri` | Kerala + Active | 1 | `U67253KL2000PLC174802` — Sahyadriya Agro Limited |
| `Qilon Steels` | Uttar Pradesh + Active | 1 | `U18067UP2010PTC145758` |
| `Udayan Healthcare` | Kerala + Active | 1 | `U77644KL2022PTC152334` |
| `PTC100` | Strike Off | 3 | `U63241UP2023PTC100000`, `U20696TG2013PTC100959`, `U63583TN2003PTC100274` |
| `PTC100` | Maharashtra | 0 | — |
| any | `{ state: 'all', status: 'all' }` | unchanged | filters inactive |
| any | `state: 'Atlantis'` or `status: 'Unknown'` | 0 | no matches |
| any | `{ state: null, status: 42 }` | unchanged | non-string filters ignored |
| `''` | `{ state: '  Kerala  ', status: ' Active ' }` | 29 | values trimmed |

Every filtered test case was verified to be the exact subset of the unfiltered response in the same relevance order.

## 4. False positives and false negatives discovered

### Mandatory set

After the final fixes, **0 false positives and 0 false negatives** against the expected counts and CINs for all mandatory queries.

### Resolved during Phase 2

- **Suffix-typo false negatives:** `Everlyne Foods Pvt Ltdd`, `Everlyne Foods Ltdd`, `Everlyne Foods Privat Limited`, `Everlyne Foods Private Limitedd`, `Everlyne Foods Pvt`, and `Everlyne Foods P Ltd` originally returned 0 because Fuse searched only the full canonical query, where the misspelled legal suffix caused retrieval to fail.
- **Fix:** fuzzy content-token extraction now drops generic wrapper words and trailing one-letter variants of `private`, `limited`, `pvt`, `ltd`, and `p`; Fuse is also queried with the content-only tokens. All of those variants now return the single intended record `U91543WB1991PTC100411` as `previous-fuzzy`.
- Also verified after the fix: `Manthan Logistics Pvt Ltdd`, `Manthan Logistics Privat Limitd`, `Chandka Textles Pvt Ltd`, `Qilon Steels Pvt Ltd`, and `Qilon Steels Limited` retain their full expected result counts (7, 7, 5, 6, and 6).

### Remaining known limitations and deliberate behavior

- **Trailing `India` typo still misses:** `Everlyne Foods Indiaa`, `Everline Foods Indiaa`, `Bluepeak Foods Indiaa`, and `Everlyne Foods Indian` return 0. Exact `India` and `(India)` work correctly. Only trailing legal-form typos are stripped; I did not weaken the similarity gate to mask this.
- **Literal token semantics for `Pvt Ltd`:** `Bluepeak Pvt Ltd` returns 23, while `Bluepeak Limited` and `Bluepeak` return 25. The two excluded records are `Bluepeak Infra India Limited` (`U26441RJ1988PLC100137`) and `Bluepeak Agro Limited` (`U75012KL1992PLC179597`), which are `Limited` but not `Private Limited`. This follows from treating `Pvt Ltd` as the exact canonical tokens `private limited`, so it is expected rather than a regression.
- **Letter-only CIN fragments:** `PTC` returns 0 in `name` mode because it contains no digit. Any fragment containing a digit (for example `PTC100` or `TG1997`) routes to the CIN engine. This matches the approved routing rule.
- **Single misspelled sector words return the genuine sector group:** `Foodz` returns 49 fuzzy matches, `Tradng` 55, and `Chemcal` 70. Every returned record genuinely contains that sector word; no unrelated brands are introduced. Multi-word queries with a distinctive brand word remain tightly scoped (`Bluepeak Foodz` → 3, `Manthan Foodz` → 3, `xyzzy Foods` → 0).
- **Low-tier `Bluepeak Indra` behavior:** returns 10 results — three `Bluepeak Infra` records at tier 560, followed by seven Bluepeak … India records at tier 320, where `indra` is treated as a low-similarity match for the non-core word `india`. All ten still belong to the Bluepeak brand, so I left this as a low-tier fuzzy result.

## 5. Build, lint, and test results

| Command | Result |
|---|---|
| `npm test` | **PASS** — 6 test files, **152 tests passed** (23 existing Phase 1 tests + 129 new Phase 2 tests) |
| `npm run lint` | **PASS** — `oxlint`, exit 0, no warnings or errors |
| `npm run build` | **PASS** — Vite 8.4.6, 2,255 modules transformed, built in 771 ms |

Build output: `dist/index.html` 0.71 kB; `dist/assets/index-Cu-lG_x1.js` 262.15 kB (gzip 83.02 kB); `dist/assets/index-DJBDNPez.css` 42.96 kB (gzip 11.12 kB), plus self-hosted font files.

**Working tree remains uncommitted** (`README.md` modified; 4 library files and 4 test files untracked). I am stopping here for your review and approval before committing or starting UI work.

* * *

**ChatGPT:**

(Phase 2 approved, with one refinement)

This is a strong implementation. The search engine is now much more than a basic Fuse.js search: it has normalization, relevance tiers, CIN-specific matching, fuzzy candidate retrieval, token-level validation and regression tests.

**I approve the architecture and the overall search strategy.** The report also demonstrates good engineering judgment: the team identified false negatives, fixed them, and documented the remaining limitations instead of hiding them.

## 1. What I particularly like

- All 600 current names and all 90 previous names are searchable.
- All 600 exact CIN searches return the correct company.
- Current-name matches rank above previous-name matches.
- Exact matches beat fuzzy matches, regardless of company status.
- Duplicate company names remain separate records.
- Combined filters preserve relevance order.
- Search logic is separated from React.
- 152 tests pass, with clean lint and production build.

## 2. One issue to fix before Phase 3

The report mentions this result:

`Bluepeak Indra` → 10 results, including seven companies containing `India`, because `indra` is treated as a fuzzy match for `india`.

I don't consider those seven results useful. A user searching for `Indra` should not automatically receive companies containing `India` just because the words are similar.

Also review the single-word typo cases:

- `Foodz` → 49 results.
- `Tradng` → 55 results.
- `Chemcal` → 70 results.

These aren't necessarily incorrect, but we should avoid flooding users with weak fuzzy matches.

### Send this refinement to Chat 2

Phase 2 is approved overall. Before moving to Phase 3, make one focused refinement to fuzzy-search precision.

1. Investigate `Bluepeak Indra`. It currently returns 10 results, including seven companies where `India` is treated as a fuzzy match for `Indra`. These are weak and misleading matches. Ideally, only the three genuine `Bluepeak Infra` records should remain.

2. Review single-word fuzzy queries such as `Foodz`, `Tradng`, and `Chemcal`. Avoid returning large result sets from weak spelling similarities. Do not break legitimate exact searches such as `Foods`, `Trading`, and `Chemicals`.

3. Revalidate all mandatory typo cases:
   - Chandka Textles
   - Qilon Steels
   - Sahaydri
   - Sahayadri
   - Everlyne Foods
   - Bluepeak Foodz
   - Manthan Foodz

Do not simply raise every threshold blindly. Choose a sensible confidence rule based on the actual dataset and add regression tests for both the legitimate matches and rejected weak matches.

Run npm test, npm run lint and npm run build again.

Keep the scope limited to search logic and tests. Do not modify the UI or start Phase 3.

Afterward, report the changes and wait for approval.

## 3. What we'll build in Phase 3

(Next: Premium UI)

> Interactive content unavailable: AsyncImageGroup

Once the refinement is complete, we'll build:

1. **Hero:** premium FileSure branding with an animated CSS 3D visual.
2. **Search:** prominent search input, suggestions and clear controls.
3. **Filters:** state and status selectors with active-filter chips.
4. **Results:** polished company cards, highlighted matches and match-type labels.
5. **Interactions:** copy CIN, view details, hover effects and smooth transitions.
6. **Responsive layout:** carefully designed desktop and mobile experiences.

One design principle: the search bar and company results must remain the stars of the application. The 3D animation should make the product memorable without getting in the way.

**For now, let's fix that one search-quality issue before spending time on the visual layer.**

* * *

**You:**

# Phase 2 refinement — fuzzy-search precision

## Changes

Only search logic and tests were modified:

- **`src/lib/ranking.js`**
  - `scoreFuzzyField` now rejects a candidate field when any content query word matches only a wrapper word (`private`, `limited`, `india`). Previously that word was silently skipped, allowing the remaining word to carry the match.

- **`src/lib/search.js`**
  - Added and exported `MAX_SINGLE_WORD_FUZZY_RECORDS = 40`.
  - `createSearchEngine` now precomputes how many records contain each core word in their current or previous name.
  - Single-word fuzzy matches are accepted only when the matched core word occurs in at most 40 records. The count is corpus-wide, so filters cannot make a weak typo look confident.

- **`tests/ranking.test.js`** and **`tests/search.test.js`**
  - Added 19 regression tests covering the new precision rules, legitimate fuzzy matches, and rejected weak matches.

No UI, README, CSV, dependency, or config changes were made.

## 1. `Bluepeak Indra`

**Root cause:** For records such as `Bluepeak Trading India Private Limited`, the query word `indra` matched the non-core word `india`. That word was skipped instead of rejecting the field, so `Bluepeak` alone produced a low-tier fuzzy match (tier 320).

**Fix:** Every content query word must now match a core word.

`Bluepeak Indra` now returns exactly:

```text
U26441RJ1988PLC100137  Bluepeak Infra India Limited        current-fuzzy  tier 560  highlight Bluepeak|Infra
U86225WB2009PTC173706  Bluepeak Infra Private Limited      current-fuzzy  tier 560  highlight Bluepeak|Infra
U20298TN2003PTC150690  Bluepeak Infra India Private Limited current-fuzzy tier 560  highlight Bluepeak|Infra
```

The seven `Bluepeak … India …` records are gone. Existing direct searches remain unchanged:

- `Bluepeak Infra` → 3 `current-core-exact` (tier 900)
- `Bluepeak India` → 9 `current-tokens` (tier 740)

## 2. Single-word fuzzy confidence rule

The actual dataset has 37 core words with a clear split:

- **12 sector words:** appear in **42–70** records (`logistics` 42 … `chemicals` 70)
- **25 brand words:** appear in **17–37** records (`nilgirica` 17 … `vasundhra` 37)

The limit of **40 records** sits in the gap between those groups. A one-word typo has no second word to disambiguate it, so it is only allowed to expand when its matched word is distinctive enough.

| Query | Before | Now | Classification |
|---|---:|---:|---|
| `Foodz` | 49 | **0** | Foods occurs in 49 records |
| `Tradng` | 55 | **0** | Trading occurs in 55 records |
| `Chemcal` | 70 | **0** | Chemicals occurs in 70 records |
| `Steelz`, `Textles`, `Agroo`, `Helthcare`, `Electrikals`, `Packging`, `Infraa`, `Softwear`, `Logistcs` | sector groups | **0** | All 12 sector words covered |
| `Foods` | 49 | **49** | Exact direct search unchanged |
| `Trading` | 55 | **55** | Exact direct search unchanged |
| `Chemicals` | 70 | **70** | Exact direct search unchanged |

The filter-independence test also confirms `Foodz + Kerala + Active`, `Tradng + Maharashtra + Active`, and `Chemcal + Gujarat + Active` still return 0.

Distinctive single-word brand typos still work:

| Query | Result |
|---|---:|
| `Chandka` | 20 `current-fuzzy` |
| `Qilon` | 31 = 26 `current-fuzzy` + 5 `previous-fuzzy` |
| `Everlyne` | 27 = 23 `current-fuzzy` + 4 `previous-fuzzy` |
| `Bluepeek` | 25 = 24 `current-fuzzy` + 1 `previous-fuzzy` |

## 3. Mandatory typo revalidation

| Query | Total | Breakdown | Tiers |
|---|---:|---|---|
| `Chandka Textles` | **5** | 5 `current-fuzzy` | 545 |
| `Qilon Steels` | **6** | 6 `current-fuzzy` | 534 |
| `Sahaydri` | **24** | 22 `current-fuzzy` + 2 `previous-fuzzy` | 440 / 420 |
| `Sahayadri` | **24** | 22 `current-fuzzy` + 2 `previous-fuzzy` | 440 / 420 |
| `Everlyne Foods` | **1** | 1 `previous-fuzzy` | 563 |
| `Bluepeak Foodz` | **3** | 3 `current-fuzzy` | 560 |
| `Manthan Foodz` | **3** | 2 `current-fuzzy` + 1 `previous-fuzzy` | 560 / 540 |

All mandatory typo results and CIN sets are unchanged.

## 4. Checks

- `npm test`: **PASS** — 6 files, **171 tests passed** (19 new)
- `npm run lint`: **PASS** — no warnings or errors
- `npm run build`: **PASS** — Vite 8.4.6, 2,255 modules, built in 1.68s
- `public/companies.csv` hash unchanged: `fad7d590ec092e0fd3c67a2cd499b39f7e7a84906cfc5357fde6277b1a572e09`

The refinement is uncommitted. Waiting for your approval before committing or starting Phase 3.

* * *

**ChatGPT:**

(Phase 2 refinement approved)

The refinement addresses both issues without weakening exact searches:

- **`Bluepeak Indra`** now excludes the seven incorrect India matches while preserving the three Infra matches.
- **Single-word fuzzy searches** now avoid flooding results for common sector terms, while distinctive brand typos still work.
- Mandatory multi-word typo cases and CIN searches remain intact.
- All **171 tests pass**, lint is clean, and the production build succeeds.

The 40-record cutoff is a deliberate dataset-specific rule, not a universal fuzzy-search threshold. That is acceptable here because it is based on the observed gap between the dataset's brand and sector word frequencies.

You can now commit Phase 2 and move to Phase 3. Keep the commit separate from the UI work so the search engine remains a stable checkpoint.

Paste this into Chat 2:

Phase 2 refinement is approved.

### Step 1 — Commit Phase 2

1. Review the complete diff.
2. Confirm only the intended search logic, tests, and README changes are included.
3. Run:
   - `npm test`
   - `npm run lint`
   - `npm run build`
4. Commit the Phase 2 work with message:

   `feat: implement ranked company search`

5. Report the commit hash and confirm the working tree is clean.

### Step 2 — Implement Phase 3: Premium UI

After the commit succeeds, implement the UI only. Do not start deployment.

**Product direction**

Build FileSure as a polished, premium company-intelligence search product—not a generic admin dashboard.

Visual identity:
- Deep navy: `#0A1F33`
- Forest green: `#14532D`
- Warm off-white: `#F7F3EA`
- Paper white: `#FFFDF8`
- Fraunces for headings; Manrope for body text.
- Monospace styling for CIN/company numbers.
- Clean spacing, subtle borders, restrained shadows, excellent typography.

**Main experience**
- A strong hero section with a clear FileSure identity and concise explanation.
- A prominent, accessible company search input visible immediately.
- A tasteful CSS-only 3D connected-company/data orb as a decorative hero element. Use transforms and opacity, slow movement, and a static fallback for reduced-motion users. No Three.js or WebGL.
- Search suggestions/examples using real dataset terms.
- State and company-status filters.
- Active filter chips, clear-filter action, and visible result count.
- Company result cards showing:
  - Current company name
  - Status
  - CIN/company number with copy action
  - State
  - Incorporation date
  - Paid-up capital
  - Previous name, when available
  - Match type/field where relevant
  - Highlighted matching text
  - View-details action
- A details drawer with all available CSV fields. Do not invent company information, addresses, directors, or history.

**Search integration**
- Use the existing search engine and its current API.
- Do not rewrite or weaken the approved search logic.
- Keep ranking, filters, highlighting, and result metadata working.
- Empty query should show the directory, initially displaying 12 records with a Show More action.
- Preserve the existing loading, CSV error, and retry behavior.

**States to implement**
- Initial loading
- CSV load error with retry
- Empty query / company directory
- No search results
- No results after filters
- Generic or unhelpful query guidance
- Invalid overly long query
- Active filters and clear filters

**Responsive and accessibility requirements**
- Support widths from 320px upwards.
- No horizontal overflow.
- Semantic landmarks and accessible labels.
- Keyboard-accessible controls and visible focus states.
- Announce result updates using `aria-live`.
- Details drawer should close with Escape and overlay click, manage focus, and restore focus to its trigger.
- On mobile, the drawer can become a full-height sheet.
- Respect `prefers-reduced-motion`.
- Maintain readable contrast and usable touch targets.

**Engineering constraints**
- Frontend only: React + Vite.
- No backend, database, authentication, or unnecessary services.
- No fabricated data.
- Do not add Three.js or heavy animation libraries.
- Keep components understandable and reasonably small.
- Avoid unnecessary dependencies.
- Add or update tests for important UI behavior where practical.

### Step 3 — Validate and report

Run the complete test suite, lint, and production build.

Manually check:
- Exact company search
- Previous-name search
- CIN search
- Required typo searches
- State and status filters together
- Clearing filters
- No-results behavior
- Details drawer and copy CIN
- Mobile layout at 320px
- Reduced-motion behavior

Report:
1. Files created/modified.
2. Main UI components and their responsibilities.
3. Tests, lint, and build results.
4. Any known issues or incomplete behavior.
5. A screenshot or preview of the finished UI, if available.

Do not deploy, create a GitHub remote, or begin another phase. Stop and wait for review.

**Next checkpoint:** send me Chat 2's Phase 3 report and screenshots. I'll review the actual interface and functionality before we move to deployment.

* * *

**You:**

Phase 3 is implemented, tested, and browser-validated. All changes remain uncommitted for your review.

## 1. Files created and modified

**Created**
- `public/robots.txt`
- `docs/screenshots/`: six validation screenshots covering desktop/mobile hero, results, directory, and drawer
- `src/components/details/CompanyDrawer.jsx`
- `src/components/hero/Hero.jsx`, `CompanyOrb.jsx`
- `src/components/layout/SiteFooter.jsx`
- `src/components/results/ResultsSection.jsx`, `ResultCard.jsx`
- `src/components/search/SearchPanel.jsx`
- `src/components/states/LoadingPanel.jsx`, `ErrorPanel.jsx`
- `src/components/ui/CopyButton.jsx`, `ExampleChips.jsx`, `FilterSelect.jsx`, `HighlightedText.jsx`
- `src/hooks/useCopyToClipboard.js`
- `src/lib/clipboard.js`, `examples.js`, `pagination.js`, `resultLabels.js`
- `tests/ui-helpers.test.js`, `tests/ui.test.jsx`

**Modified**
- `README.md` — updated for Phase 3 architecture, components, verification, and screenshots
- `index.html` — title, meta description, theme color
- `src/App.jsx` — application shell and UI state wiring
- `src/components/layout/Brand.jsx`, `SiteHeader.jsx`
- `src/components/ui/StatusBadge.jsx`
- `src/styles/index.css`
- `vite.config.js` — include `.jsx` tests

**Removed**
- `src/components/foundation/DataReadiness.jsx`
- `src/components/foundation/RecordPreview.jsx`

The CSV and Phase 2 search engine were left unchanged. `public/companies.csv` SHA-256 remains `fad7d590ec092e0fd3c67a2cd499b39f7e7a84906cfc5357fde6277b1a572e09`.

## 2. Main UI components and responsibilities

| Component | Responsibility |
|---|---|
| `App.jsx` | Owns query, state/status filters, visible-card count, and drawer state. Builds the search engine once and resets paging on query/filter changes. Renders the skip link, landmarks, and drawer at app root. |
| `Hero.jsx` / `CompanyOrb.jsx` | Responsive headline, dataset-aware description, CSS-only connected-data orb with a compact mobile variant. |
| `SearchPanel.jsx` | Labelled search input, clear-search action, state/status selects, real example chips. |
| `ResultsSection.jsx` | Result heading, live summary, active filter chips, guidance/no-results panels, 12-card paging, Show More, focus handoff to the end note. |
| `ResultCard.jsx` | Status, highlighted name, CIN copy panel, state, incorporation date, paid-up capital, previous name, match label, and View details trigger. |
| `CompanyDrawer.jsx` | Accessible modal dialog showing the seven CSV fields plus search-match context. Handles focus trap, initial focus, Escape/overlay close, scroll lock, mobile full-height sheet, focus restoration, and CIN copy. |
| `LoadingPanel.jsx` / `ErrorPanel.jsx` | Loading skeleton and CSV error panel with details and retry. |
| `SiteHeader.jsx`, `Brand.jsx`, `SiteFooter.jsx` | Banner branding/stats and source-data footer. |
| `HighlightedText.jsx`, `CopyButton.jsx`, `FilterSelect.jsx`, `ExampleChips.jsx`, `StatusBadge.jsx` | Shared highlighting, copy, filter, example, and status UI primitives. |
| `resultLabels.js`, `pagination.js`, `clipboard.js`, `examples.js`, `useCopyToClipboard.js` | Plain helpers and copy state for labels, paging, clipboard, and real example searches. |

## 3. Tests, lint, build, and browser validation

- **Tests:** `npm test` — **8 files, 212 tests passed** (171 Phase 2 engine tests + 41 UI tests).
- **Lint:** `npm run lint` — **clean**.
- **Build:** `npm run build` — **succeeded**. Production output: ~328 kB JS (104 kB gzip), ~62.6 kB CSS (14.5 kB gzip), plus self-hosted fonts and static assets.
- **Lighthouse on production preview:** **Accessibility 1.00, Best Practices 1.00, SEO 1.00**, no failures.
- **Responsive checks:** 320×568, 360×640, 375×667, 768×1024, 1024×768, 1280×800, 1440×900. No horizontal page overflow; hero headline is two lines at every tested width; search input is visible above the fold at 320×568; full 400×400 orb renders from 1024px upward; cards are two-column only from 1024px upward so fact labels are not cramped.
- **Interaction smoke on production preview:** exact search, CIN match, highlighted text, filter reset, drawer open/focus trap/Escape, focus restoration, copy-CIN via real keyboard Enter, and live-region announcement. Console errors: none.

## 4. Known issues and caveats

- No blocking functional defects found in the tested flows.
- UI component tests use `renderToStaticMarkup` because no jsdom/testing-library dependency was added. Interactive behaviors such as focus trapping, clipboard feedback, and Escape closing were validated manually in the browser, not in Vitest.
- `prefers-reduced-motion` is implemented in CSS and reviewed; live browser emulation of that media feature was unavailable with the current tooling.
- Responsive validation used fixed-width same-origin preview frames because the browser tool has no viewport-emulation command.
- Search/filter/drawer state is in-memory by design; reloading returns to the directory and there are no per-company deep links.
- `robots.txt` was added as a small static fix for the only Lighthouse SEO warning.

## 5. Screenshots and preview

The production build is currently being served at **http://localhost:4174** via `vite preview`; the dev server is at **http://localhost:4173**.

Screenshots are in `docs/screenshots/`:
- `desktop-1440-hero.jpg`
- `desktop-1440-results.jpg`
- `desktop-1024-drawer.jpg`
- `mobile-320-hero.jpg`
- `mobile-320-directory.jpg`
- `mobile-320-drawer.jpg`

`README.md` embeds and links these images.

Nothing has been committed, pushed, or deployed. I’m ready for your review.

* * *

**ChatGPT:**

(Phase 3 technically approved)

This is a strong implementation report. The main requirements appear covered, and the validation is substantially better than simply checking whether the app builds.

### Review results

| Area | Assessment |
| --- | --- |
| Search integration | (Pass) |
| UI components and architecture | (Pass) |
| Accessibility interactions | (Pass) |
| Responsive layouts | (Pass) |
| Loading and error states | (Pass) |
| Tests: 212 passed | (Pass) |
| Lint and production build | (Pass) |
| Lighthouse results | (Pass) |

### Two things to check before committing

1. **Visual review:** I haven't actually seen the six screenshots yet. The filenames and validation report don't let me judge typography, spacing, visual hierarchy, or whether the 3D orb looks polished rather than distracting.
2. **Reduced-motion:** The CSS implementation is reported as present, but it hasn't been browser-tested. This is a small remaining verification item, not a blocker to the overall implementation.

### Next step

Please upload these two screenshots from `docs/screenshots/`:

- `desktop-1440-hero.jpg`
- `mobile-320-directory.jpg`

I'll review the actual visual design and mobile experience. Keep the changes uncommitted for now. Once the visual review passes, we'll commit Phase 3 as a separate checkpoint and move on to GitHub and Vercel deployment.