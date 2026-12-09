# HANDOFF: CoinQuest — A Savings Goal Tracker for Students

> HOW TO USE THIS FILE
> 1. Replace every [bracketed text] with your own answer.
> 2. Delete the "Tip" lines when you are done.
> 3. Keep this file inside your project root folder (next to index.html).

---

## 1. Student Information

- **Name:** Palcis, Derren
- **Course & Section:** HUMCOM1 - IDA1
- **Root Folder Name:** [Activity Number, Lastname - Folder]
- **Date of Week 1 Check:** November 4 2026
- **No-Switch Policy:** [/] I understand that my theme is LOCKED after the Week 1 check and I cannot change it later.

---

## 2. UX Project Proposal

### 2.1 User Problem
*What real problem will your website help solve? Who has this problem?*

Many students find it hard to save money because their allowance goes quickly on snacks and small purchases, and saving feels boring or too big a task. My website, CoinQuest, helps by turning saving into a small adventure: students set a goal, log what they save, take weekly challenges and get a simple suggestion of how much to set aside each day.

### 2.2 Target Audience
*Describe the people who will use your website.*

- **Age range:** Around 12-18 years old (students who get a weekly allowance)
- **Who they are:** Filipino junior and senior high school students (amounts are shown in pesos, ₱) who are just starting to manage their own money
- **Devices they use:** Mostly smartphones, sometimes a laptop
- **Internet access:** Often mobile data, so the pages should load fast
- **Accessibility needs:** Needs readable text, strong color contrast, and buttons that are easy to tap
- **How this affects my design:** Simple 7-link menu that wraps on small screens, big pill-shaped buttons, a "Skip to content" link, labeled form fields, images with alt text and lazy loading, and the whole site works with only HTML, CSS and a little JavaScript (no server, no login)

### 2.3 Chosen Aesthetic Theme
*How will your website look and feel?*

- **Theme name:** Savings Quest (a soft purple "space adventure" look with gold coins)
- **3 mood words:** playful, encouraging, friendly
- **Why this theme fits my users:** Students usually see saving as boring, so the purple-and-gold game style, the coin logo and the streak "flame" make it feel like leveling up instead of a chore. The messages stay positive ("no pressure, just progress!") so nobody feels bad about saving a small amount.

### 2.4 Interface Goals
*What should users be able to do on your website? Make each goal clear and specific.*

1. Users can create a savings goal with a name, target amount and weekly allowance on the Set Goal page in under a minute.
2. Users can open any goal from My Goals and log how much they saved today, then see the saved amount, remaining amount and progress percentage update right away.
3. Users can see their daily saving streak and the 5 weekly challenges on the Challenges page, and get a 1%, 5% and 10% suggested amount on the Recommend page.
4. Users can read all text comfortably on a phone, and reach any page from the top menu in one click.

---

## 3. Design Tokens Summary
*Copy these from the :root block in style.css.*

> Note: my CSS file is a single `style.css` in the root folder, and I named my tokens by color name instead of the template names, so the table below uses my real token names.

| Token Name | Value | Where I Use It |
| ---------- | ----- | -------------- |
| --purple | #6948d8 | Main buttons ("Save Goal", "Add Savings", "Calculate") |
| --violet | #7554df | Accent purple for gradients and highlights |
| --gold | #ffbd35 | Secondary buttons, coin logo, highlights |
| --navy | #211c68 | Headings (h1-h3) and brand name |
| --deep | #292078 | Dark purple shades in the header and hero areas |
| --lavender | #eeeaff | Soft background areas and light highlights |
| --pale | #f7f5ff | Very light page background tint |
| --ink | #211d62 | Main text color |
| --muted | #69659a | Small, secondary text |
| --line | #e4defe | Borders of cards and form fields |
| --cyan | #45c8dd | Small accent color |
| --gutter | clamp(12px, 3vw, 48px) | Side spacing of the page (small on phones, bigger on wide screens) |
| Body font | 'DM Sans', Arial, sans-serif | All body text |
| Heading font | 'Nunito', sans-serif | Headings and the brand name |
| Base font size | 16px (browser default) | Normal text; small labels and hints use 11-15px |
| Card background | #fff | Form cards and goal cards (no token yet) |

---

## 4. Folder Structure

My project is flat (all files are in one folder). I did not make separate `css/` or `assets/` folders.

```plaintext
[Activity Number, Lastname - Folder]/
├── index.html            (Home)
├── goal-setup.html       (Set a new goal)
├── my-goals.html         (List of goals)
├── goal-tracker.html     (Progress + add savings)
├── challenges.html       (Weekly challenges + daily streak)
├── recommendation.html   (1% / 5% / 10% savings suggestion)
├── about.html            (About Us, how to use, feedback form)
├── style.css             (All styles)
├── script.js             (All JavaScript, one section per page)
├── HANDOFF.md
├── Images (11 files, all small, 12-46 KB each):
│   joy.jpg, joye.jpg, joyes.jpg, jab.jpg, jabi.jpg, jabile.jpg,
│   goal.jpg, savings.jpg, savingss.jpeg, finances.jpg, Finance.jpg
└── Videos (7 .mp4 files, about 7-44 MB each):
    Checking & Savings Accounts Explained in 3 Minutes.mp4
    Elmo's Spend, Share, and Save Jars _ Financial Education.mp4
    Financial Literacy Explained in 5 Minutes.mp4
    How Does Savings Account Interest Work_.mp4
    Savings Goals for Kids _ What are Savings goals_ ... Teaching money kids.mp4
    This 5 Minute Trick Saved Me from Financial Collapse.mp4
    What is a Financial Statement_ Learn the basics in Minutes!.mp4
```

---

## 5. Progress Log

- [x] **Week 1:** Folder created, :root tokens added, proposal written
- [x] **Week 2:** Semantic HTML, navigation, form card, centered layout
- [x] **Week 3:** Built all 7 pages with the same header, nav and footer. Added script.js so the site really works: goals and savings are saved in the browser (localStorage), the tracker updates the progress bar, the Challenges page shows a 7-day saving streak, and the Recommend page calculates 1%, 5% and 10%. Added responsive breakpoints for phones (650px, 520px, 420px and 390px).

---

## 6. Handoff Notes
*Write as if another student must continue your work tomorrow.*

- **What is finished:**
  - Seven linked pages: Home, Set Goal, My Goals, Tracker, Challenges, Recommend and About Us, all sharing one header, nav and footer.
  - Set Goal: saves a goal name, target and weekly allowance, then opens My Goals.
  - My Goals: lists every goal with a mini progress bar. Each goal name opens its own tracker (`goal-tracker.html?id=...`). A goal that reached its target shows a "Remove goal" button.
  - Tracker: shows Saved, Remaining and Progress %, and lets the user add savings. When the goal is reached, a "You reached your goal!" panel appears.
  - Challenges: shows the 5 weekly challenges and a daily streak (last 7 days, current streak and total active days) based on the days savings were logged.
  - Recommend: suggests 1%, 5% and 10% of the allowance left today, with 5% highlighted.
  - About Us: how-to-use steps and a Help / Comments form.
  - Accessibility basics: skip link, `aria-label` on the nav and videos, `aria-live` on messages, alt text on images, lazy-loaded images.
  - All data stays in the user's own browser (`coinquestData` in localStorage), so there is no backend or login.
- **What is not finished yet:**
  - The weekly challenges are fixed text: only Week 1 is marked "Done" in the HTML, and the user cannot tick the others yet.
  - The weekly allowance from Set Goal is saved but not shown or used anywhere else yet.
  - The Recommend page is not connected to a goal (it doesn't know how much is left to save).
  - The feedback form on About Us is a demo only: nothing is sent or stored.
  - There is no way to edit a goal or undo a savings entry (goals can only be removed after they are reached).
  - Old savings entries (`deposits`) are stored but not displayed as a history list.
- **Known problems or bugs:**
  - The thank-you message in the feedback form (in `script.js`, section B6) ends with "I love you", which is not suitable for a school project. It should be changed to a professional message.
  - All 11 images and all 8 videos are in the project folder, and every image filename in the HTML matches a real file. The video filenames in the HTML are long and contain spaces and special characters (like `&`, `’` and `!`), so they must match the real files exactly. If a video does not play after uploading to a host, rename the file and update the `src` in the HTML (for example `challenges-tips.mp4`).
  - The videos are heavy: total about 124 MB, and the biggest one (`Financial Literacy Explained in 5 Minutes.mp4`) is about 44 MB. This is a lot for students on slow mobile data. The pages use `preload="metadata"` so videos do not download until played, but compressing them would be better.
  - Some images may be from the internet and one (the blackboard "FINANCE" picture, `Finance.jpg`) still has a watermark on it, so it needs proper credit or should be replaced.
  - `style.css` has a comment at the top of section A ("/*A. SHARED") that is not closed properly. It still works, but it should be tidied.
  - Saved data lives only in one browser, so clearing the browser data or switching devices removes the goals.
- **Next steps:**
  1. Replace the feedback message "I love you" with a proper thank-you message.
  2. Make the weekly challenges clickable so students can mark them done and have that saved.
  3. Show the weekly allowance on the tracker or recommendation page and let the Recommend page use the selected goal.
  4. Show a list of past savings entries under the tracker and add an "undo last entry" button.
  5. Rename and compress the video files, replace or credit the watermarked image, then test every page on a phone-size screen.
  6. Move the CSS and images into `css/` and `assets/images/` folders to follow the required folder structure, and update the file paths in the HTML.

---

## 7. Sources and Credits

**Videos (embedded on the pages, in the same order as the pages use them):**

- SimpleMoneyLyfe. (2022). *Checking & Savings Accounts Explained in 3 Minutes* [Video]. YouTube. https://youtu.be/iZGljcA3G24 (Home page)
- Sesame Workshop. (2023). *Elmo's Spend, Share, and Save Jars | Financial Education* [Video]. YouTube. https://youtu.be/oqgtFqd8nHo (Challenges page)
- LearningMole. (2022). *Savings Goals for Kids | What are Savings goals? | Financial education for kids | Teaching money kids* [Video]. YouTube. https://youtu.be/v-mlEQ7KW5Q (About Us page)
- Discover. (2017). *How Does Savings Account Interest Work?* [Video]. YouTube. https://youtu.be/8edPzh71RIQ (Goal Tracker page)
- LaFerriere, K. (2025). *Financial Literacy Explained in 5 Minutes* [Video]. YouTube. https://youtu.be/9NkwXmJ5QtU (Set Goal page)
- Accounting Basics. (2025). *What is a Financial Statement? Learn the basics in Minutes!* [Video]. YouTube. https://youtu.be/Ev_EvBbTfe4 (Recommend page)
- Offline Humanity. (2025). *This 5 Minute Trick Saved Me from Financial Collapse* [Video]. YouTube. https://youtu.be/hVtpcTkz9dQ (My Goals page)

**Images and reference pages:**

- Vecteezy. (n.d.). Free savings photos. https://www.vecteezy.com/free-photos/savings
- Vecteezy. (n.d.). Free saving money photos. https://www.vecteezy.com/free-photos/saving-money
- Dreamstime. (n.d.). Financial literacy illustrations. https://www.dreamstime.com/illustration/financial-literacy.html
- iStock. (n.d.). Goals and objectives photos. https://www.istockphoto.com/photos/goals-and-objectives
- Fragasso Advisors. (n.d.). Financial Literacy Month. https://www.fragassoadvisors.com/blog/financial-literacy-month/
- UNO Digital Bank. (n.d.). High interest savings vs. time deposits. https://www.uno.bank/blogs/high-interest-savings-vs-time-deposits/
- JS Bank. (n.d.). Monthly savings accounts vs. fixed deposits: Which is right for you? https://www.jsbl.com/monthly-savings-accounts-vs-fixed-deposits-which-is-right-for-you/
- Google search share link (image source): https://share.google/Ef0CjRm2aFQbvsBho

**Fonts:**

- Google Fonts. (n.d.). DM Sans and Nunito. https://fonts.google.com
