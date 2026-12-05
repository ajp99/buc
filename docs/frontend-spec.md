# Frontend & UI/UX Spec (v2)

**Status: LOCKED**: approved by the owner on 2026-12-05.
This spec covers the frontend, UI/UX and the backend changes the frontend needs. It builds on the v1 app that is already built (plan: `tuition-class-web-wild-stroustrup.md`). Wherever the two differ, this spec wins. Any change to it needs the owner's approval.

---

## 1. Brand & visual design

### 1.1 Brand
- The owner supplies the class name and logo. The logo goes in `public/brand/`, SVG preferred and PNG accepted.
- Name and logo are read from one config file, so they can be swapped without touching code.

### 1.2 Visual direction
- **Bright & playful** for every role: public visitors, students, parents, co-teachers and admin.
- Multi-color subject tiles, rounded shapes and larger icons.
- **One theme for everyone.** The junior theme (`.theme-junior`, for standards below 8) is removed.
- **Light mode only.**

### 1.3 Typography & color
- **Fonts:**
  - **Poppins** for headings and **Hind** for body text. Hind covers both Latin and Devanagari.
  - Loaded with `next/font`, **at most 2 weights per font**.
- **Subject colors:**
  - Each subject gets a color automatically from a fixed palette of 8 accessible colors. The color comes from a stable hash of the subject name, so a subject always keeps the same color.
  - There is no admin color picker.

### 1.4 Components, motion & assets
- **Motion:** gentle micro-interactions (a bounce on press, cards lifting slightly, smooth tab and sheet transitions). All of it is off when the device asks for `prefers-reduced-motion`.
- **Celebrations, kept light:**
  - Confetti when a quiz score is 80% or more.
  - A cheerful "all homework done" state when every recent homework item is marked Done by the teacher.
  - A cheerful "fees paid" state.
  - Toasts confirming actions.
- **Loading:** skeleton loaders.
- **Empty states:** illustrations with a friendly message.
- **Assets:**
  - Lucide icons.
  - Free, open-license SVG illustrations recolored to the palette, used for empty states, the hero, celebrations, error pages and avatars.
- **Avatars:** about 12 illustrated SVG avatars for students to pick from. Photo upload is not offered.

---

## 2. Public site (visitors who are not logged in)

### 2.1 Structure & navigation
- **A multi-page site with a short Home page.** Each Home block links to its own page.
- **Pages:**
  - Home, About us, Courses (`/courses` plus `/courses/std-5` … `std-10`), Gallery, Careers.
  - Contact, Notices, FAQ, Free resources, Admissions.
  - Privacy, Terms, Enquiry, Login, and the 404, 500 and offline pages.
- **Desktop header:**
  - Sticky, with grouped dropdowns: Home | About ▾ (About us, Gallery, Careers) | Courses ▾ (All courses, Std 5…10) | Admissions ▾ (How to join, FAQ, Free resources) | Notices | Contact.
  - On the right: EN|हि, Login, **Book demo**.
- **Mobile menu:**
  - The menu icon opens a full-screen sheet with the same groups as accordions, plus the language toggle and Login.
  - **Book demo**, WhatsApp and Call are pinned at the bottom of the sheet.
- **Inner pages:**
  - A short colored banner with the title, a one-line intro, an illustration and a breadcrumb (Home › Courses › Std 6).
  - Each page ends with a "Book a free demo" band plus WhatsApp.
  - A back-to-top button on long pages.
- **Floating WhatsApp button** on every public page, on desktop and mobile. There is no sticky bar at the bottom of the screen.
- **No announcement strip above the header.**
- **Footer:**
  - Grouped columns: brand and contact (address, phone, WhatsApp, class hours), then the About, Courses and Admissions link groups.
  - Social icons, a map link, Privacy · Terms, and copyright.
  - The columns collapse into accordions on mobile.
- **Call-to-action priority:** "Book free demo" is the bright primary button, WhatsApp is secondary, and Call is a text link.

### 2.2 Pages
- **Home**, top to bottom:
  1. Hero (one static image or illustration, headline, call-to-action buttons) and a stats strip (static numbers).
  2. Courses preview: cards for Std 5–10.
  3. Why us: 3–4 cards on the teaching approach.
  4. The latest 3 notices.
  5. Testimonials carousel.
  6. Video intro, shown only if set.
  7. Gallery peek: 4–6 photos.
  8. Free resources teaser.
  9. Demo band.
- **Testimonial cards:** stars, the quote, the parent's name with initial and the child's standard (e.g. "Priya S., parent of Std 7"), and an initials avatar.
- **Video:** a YouTube embed that loads only on tap (a thumbnail until then). The video ID lives in config.
- **About us:** the teacher's story with a photo (bio, qualifications, experience), 3 mission and values cards, and a team section listing co-teachers with photo and subject.
- **Courses:**
  - `/courses` shows every standard as a card.
  - `/courses/std-N` shows the subjects, a note on the board, and "What students get" (weekly tests, online quizzes, homework app, doubts forum, parent updates).
  - Fees and timings are not shown.
- **Gallery:** album chips (Classroom, Events, Celebrations), a masonry grid of lazy-loaded photos, and a swipeable full-screen lightbox.
- **Careers:**
  - An open-application page with no job listings: a banner, a short intro, the application form and the demo band.
  - Form fields: name and phone (required). Optional: subjects and standards, qualification, years of experience, availability, and a message of up to 500 characters.
  - Applications land in the admin Enquiries inbox as type **Job**.
  - Resumes are sent **only on WhatsApp**, through a prefilled message button.
- **Notices:**
  - A dated list with pinned notices first and an optional tag (Admissions, Holiday, Event). Tapping a notice expands it.
  - Entries come from config, plus any admin announcement marked "Also show on public Notices".
- **Admissions:**
  - A stepper: Enquire → Free demo → Meet teacher → Enrol and get the app login.
  - An admissions status badge for each standard, from config.
  - Short policies on fee payment and refunds.
- **FAQ:**
  - Topic chips (Admission, Classes, Fees, App & Login), an accordion, and a quick search box.
  - Ends with "Still have questions? WhatsApp us".
- **Free resources:** cards filtered by standard and subject, each with a type icon (Worksheet, Notes, Sample paper). Each opens a Drive link in a new tab. Nothing is behind a sign-up.
- **Contact:** one-tap cards (Call, WhatsApp, email, address), an embedded Google Map with directions, a class hours table, and the lead form.
- **Privacy & Terms:** plain-language drafts in English and Hindi, marked "review with a lawyer". They cover:
  - what data is collected, why, and who sees it
  - the 90-day retention period
  - how to get in touch
  - fees and refunds
  - code of conduct

### 2.3 Lead capture & forms
- **One lead form with two modes**, switched by a toggle: General enquiry, or Free demo class.
  - Required fields: student name, parent phone, standard.
  - Optional fields: school name, board (CBSE/ICSE/State/Other), and a message of up to 500 characters.
  - Spam protection: the existing honeypot field and a minimum time to fill the form.
- **"Book demo" buttons** open the form in demo mode as a bottom sheet on mobile or a dialog on desktop. `/enquiry` stays available for direct links.
- **Thank-you screen:** "We'll call you within 24h", a Call button, and a WhatsApp button that opens a chat prefilled with the details entered.
- **Validation on every form in the app:** inline error under each field when you leave it and on submit, focus jumps to the first error, and messages appear in English or Hindi.

### 2.4 Login
- **Layout:** split screen. On desktop, an illustration and "Welcome back" sit on the left with the form on the right. On mobile, the form sits under a header with the logo and illustration.
- **Tabs:** **Student/Parent** (phone number, +91 prefix, numeric keypad) and **Staff** (username).
- **Helpers:**
  - Show/hide password.
  - "Forgot password?" opens WhatsApp to the teacher with "Please reset password for <phone>".
  - The last phone number used is remembered on the device.
- **Too many attempts:** after 5 failed tries, a friendly 5-minute cooldown.
- **After login:** the user goes back to the page they were trying to reach, otherwise to the home page for their role.

### 2.5 SEO, language & error pages
- **SEO:**
  - A title and description on every public page.
  - A branded 1200×630 preview image, so shared links show a card on WhatsApp.
  - `LocalBusiness` / `EducationalOrganization` structured data (JSON-LD) for Google.
  - `sitemap.xml`, and `robots.txt` blocking `/app`, `/staff` and `/admin`.
- **Language:**
  - First-time visitors always see English. The EN|हि toggle choice is remembered in a cookie.
  - URLs are the same in both languages, so Google indexes only the English pages.
- **Analytics:** none.
- **Error pages:** playful illustrated pages for 404, 500 (with a Retry button) and offline.

### 2.6 Content source
- **Text, links and settings:** all public content lives in `content/site.ts`, edited by a developer and redeployed. The one exception is the public notices that come from admin announcements.
- **Images:** stored in the repo under `public/brand/` and `public/site/`, and served through `next/image`.
- **Consent for photos and testimonials:** the owner manages it, so the code does not gate anything on consent.

---

## 3. Student screens
Parents use the student's login and see the same screens.

### 3.1 Navigation & shell
- **Bottom tabs:** Home, Homework, Quizzes, Doubts, More.
- **Wide screens (1024px and up):** a left side nav replaces the tabs, Home shows two columns, and content is at most about 1100px wide.
- **Bell inbox:** a bell with an unread count in the top bar of every page. It opens a sheet grouped into Today and Earlier. Tapping an item opens it and marks it read, and there is a "Mark all read" button.
- **More:**
  - Content: Materials, Announcements, Timetable, Fees.
  - Parent and profile: **Parent summary**, Profile.
  - Settings and help: notifications toggle, Install app card, Contact teacher, Logout.

### 3.2 Home
- **Greeting** with the student's avatar.
- **Today strip** (no fees here):
  - Homework due today or tomorrow, plus overdue homework. Overdue is red, due soon is amber.
  - Open quizzes with their close date. A quiz already started shows the minutes left.
  - The latest unread announcement, pinned until it is opened.
- **Subject tiles** in subject colors, each with a count of new items.
- **"New" badges** mean new since the student last visited. Last-seen times are stored per section in the database, so they work across devices.

### 3.3 Pages
- **Subject page `/app/subjects/[id]`:** that subject's homework, quizzes, materials and doubts, a chapter filter, and "See all" links.
- **Homework:**
  - Subject chips at the top.
  - Sections in order: Overdue → Today → Tomorrow → This week → Later → Past.
  - Each card has a subject color chip, its links, and its check status: **Done / Incomplete / Not done** plus the teacher's remark.
  - Tapping a card opens a detail sheet.
- **Quizzes:**
  - **Tabs:**
    - **Open:** time limit, close date, and **Start** or **Resume (N min left)**.
    - **Upcoming:** the date it opens.
    - **Done:** best-score ring, attempts used, and "Review answers" once unlocked.
  - **Start screen:**
    - Shows title, subject, number of questions, marks and time limit.
    - States the rule: "Retries allowed until the timer ends; best score counts".
    - A big **Start** button with a confirmation step.
  - **Taking a quiz:**
    - One question per screen, with big tappable option cards (2–4 options, text and/or image) or a numeric-answer field.
    - A progress bar, Back and Next buttons, and a review screen before submitting.
    - A small countdown in the corner of the header.
  - **Result:** score out of total, a percentage ring, best so far, confetti at 80% or more, and **Try again (N min left)**. Which answers were right or wrong is shown only after the quiz closes.
- **Materials:**
  - Subject and chapter chips, and a search box.
  - Cards show a type icon (PDF, Image, Video, Link, Notes), title, date and a "New" dot.
  - Opening a card opens a new tab, through the existing redirect that checks access.
- **Doubts:**
  - Tabs: All, Mine and Answered, with subject chips.
  - Each card shows name and avatar (or "A student" if asked anonymously), subject, a snippet, a photo thumbnail and the status.
  - An **Ask a doubt** button opens a sheet with subject, chapter, text, one photo, and an "Ask anonymously" checkbox.
  - A thread view shows the teacher's replies.
- **Announcements:** a full list in More, and each one also appears in the bell inbox.
- **Timetable:** the batch's timetable as rich text.
- **Fees:** months and payments with receipts (the same view as in the parent summary).
- **Profile:**
  - Avatar picker and language.
  - Change password (needs the current one).
  - A class contact card with Call and WhatsApp.
- **Motivation, visible only to the student:**
  - Personal best per subject.
  - A streak for homework marked Done.
  - A few badges (first quiz, a 5-quiz streak, perfect score).
  - No leaderboard.

### 3.4 Parent summary (More → Parent summary)
A printable report-card page. Sections:
1. **Fees:** a list of months showing total, paid, balance and status. Expanding a month shows each payment with its receipt link.
2. **Homework:** how many items were marked Done over the last 30 days, and the latest remarks.
3. **Quiz performance:** average best score per subject as bars, the last 10 quizzes, and a **Weak chapters** line.
4. **Missed quizzes.**
5. **Recent announcements.**
6. **Contact teacher:** Call and WhatsApp buttons.

Parents do not see doubts. The page has no PIN or lock.

### 3.5 Onboarding
- **First login:** a 3-step welcome tour (Today, Quizzes, Doubts), ending at the avatar picker.
- **Password:** changing it is not forced.
- **Sessions:** Supabase defaults apply.

---

## 4. Teacher (co-teacher) screens
- **Rights:**
  - Materials, homework (including checking it), quizzes (including the question bank and results) and doubts.
  - Only for **their assigned batches**.
  - No access to students, fees, announcements, enquiries or the audit log.
- **Bottom tabs:** Home, Homework, Quizzes, Doubts, More. More holds Materials, Profile, the notifications toggle and Logout.
- **Home:**
  - A batch switcher.
  - A to-do list: unanswered doubts, homework to check, and quizzes closing soon.
  - Quick-add buttons for Homework, Quiz and Material.
- **Homework checking:**
  - A list of students with avatars. Tapping a student cycles **Done → Incomplete → Not done**, with an optional one-line remark.
  - Saves instantly, with undo.
  - "Mark all" sets every student at once, and counts are shown at the top.
- **Doubts:**
  - A queue with the oldest unanswered first, filtered to Unanswered or All.
  - A thread view with a reply box (text and one photo), "Mark resolved", and Hide/Delete.
- **Shared authoring screens:** the same as admin; see §5.3.

---

## 5. Admin screens

### 5.1 Navigation
- **Bottom tabs on mobile; sidebar groups on desktop:**
  - **Home:** the dashboard.
  - **Academics:** Homework | Quizzes | Materials | Announcements | Timetable.
  - **People:** Students | Batches | Subjects | Staff | Promotion.
  - **Money:** Fees | Payments | Export.
  - **Inbox:** Enquiries | Doubts | Audit.
- **Profile and Logout:** behind the avatar in the top bar.
- **Floating + button,** depending on the current area:
  - Academics: new Homework, Quiz, Material or Announcement.
  - People: add a student or a staff member.
  - Money: record a payment.
- **Layout:** card lists and bottom-sheet forms are designed for mobile first; tables appear only on desktop.

### 5.2 Dashboard (Home)
- **Tiles**, each opening its section:
  - Active students.
  - New leads, with demo requests highlighted.
  - Unpaid and overdue fees, with count and ₹.
  - Open quizzes.
  - Homework due this week.
- **Chart:** student activity, active vs inactive over the last 7 days. Uses shadcn charts (Recharts), loaded only on this page.
- **Needs attention:** students who missed 2 or more quizzes in the last 30 days.
- **Also on this page:**
  - Quick actions and recent activity.
  - A storage-usage meter that turns amber at 70% of 1 GB.
  - A backup reminder when the last export is more than 7 days old.

### 5.3 Academics
- **Homework and materials form:**
  - A bottom sheet. It first shows the title, subject chips, a chapter, and the due date with quick picks (Tomorrow, In 2 days, Next week).
  - "More options" reveals a Markdown description, links (multiple Drive, YouTube or web links per homework), and a preview.
- **Quiz builder:** a 3-step wizard, saved as a draft at every step.
  1. **Details:** title, subject, chapter, open/close dates, time limit, and "show answers after close".
  2. **Questions:**
     - Cards with drag to reorder.
     - Each question has 2–4 options or a numeric answer, with image slots on the question and each option.
     - Questions can be added from the **question bank** (filter by standard, chapter or text) or imported from a CSV/Excel file.
  3. **Preview as a student, then publish.**
- **Quiz states:**
  - **Draft → Published.** Drafts are hidden from students.
  - Questions can't be edited once anyone has attempted the quiz.
- **Quiz results:** one scrolling page.
  - **Per student:** best score, attempts, time taken, and a list of students who didn't attempt.
  - **Per question:** % correct and the most-chosen wrong option, grouped by chapter.
- **Announcements:**
  - Markdown text and templates (holiday, test day, fee due, class cancelled), which the admin can edit.
  - Toggles: "Also send push" and "Also show on public Notices".
  - A push-only announcement serves as a custom broadcast.
- **After posting homework or an announcement:** a **Copy text** button copies formatted text plus the item link, for pasting into WhatsApp.
- **Timetable:** rich text per batch.
- **Form helpers:**
  - A warning before closing a form with unsaved changes.
  - "Save & add another".
  - **Duplicate** a homework item or a quiz (with its questions and images).
  - Local draft autosave.
  - "Preview as student".
- **Lists:**
  - A search box on every list.
  - Bulk actions: multi-select to delete or change status.
- **Delete:** a confirmation dialog naming the item, then an **Undo toast for 10 seconds**. This uses soft delete; the daily cron cleans up deleted rows later.

### 5.4 People
- **Students list:** search, batch chips, and cards showing avatar, name, standard, phone, a fee-status dot and when they were last active.
- **Student profile `/admin/students/[id]`:**
  - Header actions: Call/WhatsApp parent, Reset password, Edit, Remove.
  - Tabs: Overview, Fees (with Add payment), Quizzes, Homework checks, Doubts, Activity.
  - The student record also stores an optional **parent name and parent phone**.
- **Bulk import:**
  1. Download the template and upload it.
  2. A preview shows ✓ or ✗ per row, and cells can be fixed there.
  3. Import the valid rows.
  4. Get a credentials list, printable or with a WhatsApp button per student.
- **Staff:**
  - Cards show name, username, assigned batch chips and status.
  - Actions: assign batches, reset password, disable.
  - "Add staff" generates a username and password, with a WhatsApp share.
- **Promotion wizard:**
  1. Choose the date.
  2. For each batch, students are pre-ticked to move up; untick anyone held back.
  3. Review: Std 10 students become "passed out".
  4. Type `PROMOTE` to confirm.

  Old homework, quizzes and doubts are archived (the admin can still view them), and the promotion is recorded in the audit log.
- **Batches and Subjects:** restyled. Subjects also manage their **chapters list**.

### 5.5 Money
- **Fees:**
  - Month picker, **Generate fees**, and filters: Unpaid / Partly paid / Paid / Overdue.
  - One card per student showing the balance.
  - **Record payment** sheet: the amount is prefilled; choose Cash, UPI or Bank, and add an optional reference. Saving issues a receipt.
  - A **reminder bell** on each unpaid card sends a push and also offers "Copy WhatsApp message" for the parent.
- **Overdue:** a fee still unpaid after the **10th** of its month shows in red to both admin and student. The due day is set in config.
- **Partial payments:** each payment gets its **own receipt number**. The receipt shows the amount paid now, total paid, total due and the balance. Overpaying is blocked.
- **Receipt:** branded, A5 size.
  - **Content:**
    - Logo, class name, address and phone.
    - Receipt number and date.
    - Student and standard, and the month.
    - The amount in figures and in words (English/Hindi).
    - Payment method and reference.
    - "Computer-generated receipt".
  - **Sharing:** print or save as PDF, or a WhatsApp share link (prefilled text plus a link to the receipt page, which needs login).
- **Payments ledger:**
  - Every payment, newest first: date, student, month, amount, method and receipt number.
  - Filters for date range and payment method, with totals.
  - **Void a payment:** needs a reason, and is recorded in the audit log.
- **Export:**
  - **Export all** creates a multi-sheet `.xlsx` file with students, fees, payments, quiz results, enquiries and doubts.
  - This is the only backup.
- **Not included:** paying by UPI inside the app.

### 5.6 Inbox
- **Enquiries:**
  - Type chips: Enquiry, Demo, Job.
  - Status pipeline: New → Contacted → Demo done → Enrolled/Closed.
  - Cards show name, standard, phone and how long ago it came in, with Call/WhatsApp buttons and notes.
  - **Convert to student** prefills the Add student form.
- **Doubts:** the same queue and thread view as co-teachers, covering all batches.
- **Audit:** the existing audit viewer, restyled.

---

## 6. Quizzes v2: rules (backend changes)
- **Timer:** the admin sets a time limit in minutes. The window starts when the student taps Start, and the server's clock decides when it ends.
- **Attempts:**
  - Unlimited retries within the window.
  - The quiz locks for that student when the window ends. The quiz's open and close dates still apply.
- **Score:** the **best** attempt counts. The admin sees every attempt.
- **Answers:**
  - Correct answers are shown only after the quiz's **`closes_at`**, the same moment for every student.
  - They are shown only if "show answers" is enabled. The column `show_answers_after_submit` is renamed to `show_answers_after_close`.
- **Integrity:**
  - Answers autosave **to the server** as the student goes.
  - The server rejects any submission that arrives after the student's window has ended.
  - The auto-submit uses the last answers saved on the server.
  - The timer keeps running if the app is closed.
- **Question types:** 2–4 options (so True/False works) or a numeric answer (exact, or within an optional ± tolerance). The current check requiring exactly 4 options is relaxed.
- **Images:**
  - Stored in a private Supabase Storage bucket, `quiz-images`.
  - Students get short-lived signed URLs, only for quizzes in their own batch. An image URL never reveals which option is correct.
  - Images are compressed in the browser before upload, to WebP at most 1200px wide (input files up to 5 MB).
  - A CSV import brings in text only. Images are attached afterwards, and the import preview flags the rows that need one.
- **Chapters & question bank:**
  - Each subject has a list of chapters.
  - Questions, homework and materials can each carry an optional chapter tag.
  - Every question is saved to the bank for its subject. When a question from the bank is added to a quiz, it is **copied**, so later edits to the bank never change old quizzes.
- **CSV template columns:** `question, type, option_a..d, correct, marks, chapter`.
- **Database changes:**
  - `quizzes.time_limit_minutes` and a draft/published status.
  - A per-student session start time and server-side autosave.
  - Multiple `quiz_attempts` rows per student.
  - Question type and a numeric answer.
  - Option images.
  - Chapters and the question bank.
  - Updates to `submit_quiz` and `quiz_review`, the RLS policies and the pgTAP tests.

---

## 7. Notifications
- **Channels:**
  - The **in-app bell inbox** (last 30 items; works even with push off).
  - **Web push** (PWA).
  - The teacher's own WhatsApp messages, using the "Copy text" buttons.
- **Events:**
  - **A quiz opens, or is closing soon:** instant push to the batch.
  - **New homework:** collected into **one evening digest** per student.
  - **New announcement or broadcast:** sent to the batch, or to everyone.
  - **Fee reminder:** sent manually from the bell on each unpaid card.
  - **Doubts:** the student who asked is notified of a teacher's reply; teachers are notified of new doubts.
- **Quiet hours:** anything triggered after 9 pm waits until 7 am.
- **Scheduling:** Supabase `pg_cron` + `pg_net` (free). The single daily Vercel cron stays only for keep-alive and cleanup.
- **Tapping a notification** opens the exact item. There are no per-category on/off toggles.
- **Opt-in:**
  - An explainer card on Home after login, which can be dismissed. The toggle lives in **More**.
  - **On iPhone,** the card insists the app is first installed to the Home Screen and shows how.
- **What it needs:**
  - VAPID keys.
  - Database tables: `push_subscriptions` (supports several devices per user) and `notifications`.
  - A server-side sender using `web-push`. Dead subscriptions (HTTP 404/410) are removed.

---

## 8. PWA, accessibility & performance
- **Installable app (PWA):** manifest, icons, splash screen, and cached static assets.
- **Install prompt:** only through the **Install app card in More**, with no pop-up. Android gets an Install button; iPhone gets illustrated Add-to-Home-Screen steps.
- **Offline:**
  - The last-viewed Home, Homework and Announcements pages are cached, read-only, with a "Last updated" note.
  - Actions are disabled offline, and other pages show the offline page.
- **Accessibility:** best effort, without automated checks.
  - Text is 16px, and tap targets are at least 44px.
  - Every input has a label, icon buttons have names, and focus rings are visible.
  - Text keeps readable contrast against the bright colors.
- **Performance:** fonts are capped at 2 weights each, and there is no JavaScript size budget.

---

## 9. Data, privacy & free-tier guardrails
- **Removing a student:**
  - **Immediately:** login is disabled, the phone number is freed for reuse, and their doubts and photos are hidden.
  - **After 90 days:** personal data and photos are permanently deleted. Fee receipts are kept with the name anonymized.
- **Passed-out students** (Std 10 after promotion) are purged 90 days after the promotion in the same way.
- **Not built:**
  - A self-service data download for parents.
  - Recording parental consent; the owner handles it.
- **Staff assignment:** a `staff_batches` table controls which batches each co-teacher can access. It needs RLS policies and pgTAP tests.
- **Soft delete:** content tables get `deleted_at`, which powers the 10-second undo.
- **Free-tier guardrails:**
  - The daily cron pings the database so the free tier doesn't pause it.
  - Doubt photos are deleted 60 days after the doubt is resolved.
  - The dashboard shows the storage meter.
  - The daily cron runs the purges.
- **Hosting:** Vercel Hobby. The owner accepts the risk that its terms don't allow commercial use.

---

## 10. Out of scope (for now)
- **Not planned:**
  - Attendance.
  - UPI payment inside the app.
  - Monthly teacher remarks.
  - Leaderboards.
  - A separate parent login or PIN.
  - Analytics.
  - Dark mode.
  - Hindi URLs for SEO.
- **Deferred to a later version:** marks for offline tests and report cards.

---

## 11. Delivery phases
Each phase ends with typecheck, lint, unit tests, a build, and one focused e2e test, then a commit.

1. **Design system + the whole public site** (go live)
   - Design tokens, fonts, restyled components, illustrations, avatars, the brand config, and a `/dev/ui` page for the owner's sign-off.
   - Every public page in §2.2, plus SEO and the error pages.
   - **No login and no forms yet:**
     - Wherever a form or Book demo would go, show **WhatsApp (prefilled) and Call buttons side by side**. The Careers button prefills "I'd like to apply…".
     - The Login button shows a "Student app coming soon" note.
   - **Deploy to Vercel.**
     - `/app`, `/staff`, `/admin`, `/login` and `/enquiry` redirect to Home until their phases ship.
     - This phase doesn't need Supabase.
2. **Login + student app:**
   - The new login.
   - Home, the Today strip and subjects, the subject page, Homework, Materials, Announcements, Timetable, Fees and Profile.
   - The parent summary, avatars, the welcome tour, badges and streak.
   - The desktop side nav, skeletons and empty states.
3. **Quizzes v2:** everything in §6, the student quiz screens in §3.3, the quiz builder, the question bank, and results.
4. **Admin & co-teacher:**
   - The area-based navigation, dashboard, staff assigned to batches, and the rights changes.
   - Homework checking with 3 states, the form helpers, soft delete with undo, bulk actions, search, templates, Copy text, and Markdown.
   - The enquiry pipeline, **plus the public lead form, Book-demo sheet and Careers form, which replace the Phase 1 stand-ins.**
5. **Fees v2:** payment method, partial payments, the payments ledger and voiding, the A5 receipt and sharing, the overdue rule and reminders, and the parent phone.
6. **Doubts, lifecycle & data:** the doubts forum, bulk import, the promotion wizard, Export all, the purges, and the storage meter.
7. **Notifications & PWA:** the inbox, web push with scheduling and quiet hours, the opt-in card, the manifest, the install card, and the offline cache.

---

## 12. Owner inputs needed
- **Before Phase 1:**
  - Class name, and the logo in `public/brand/`.
  - Content for `content/site.ts`:
    - About and contact: tagline, teacher bio, stats, teaching approach, testimonials, team, address, class hours, phone, WhatsApp number, email, social links, map embed URL.
    - Classes and admissions: subjects and board per standard, admissions status per standard, policies.
    - Lists: FAQ (grouped by topic), notices, free-resource Drive links, gallery albums.
    - Optional: a YouTube video ID.
  - Photos in `public/site/`: the teacher, the classroom and the gallery.
- **Placeholders are fine to start;** each one is listed as a `TODO` in the config.
