> From: https://claude.ai/share/7c0065a8-2a54-4e62-bdd9-d2bdff3f352e

# you asked

message time: 2026-12-30 16:39:45

Send your work
We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.
We’d like to hear the story of your project:

* What you built. Open the page and use it, the way a customer would.
* How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
* The decisions you made. What did you choose, and why? What did you decide against?
* How you steered the AI. What did you ask for, and where did you have to change its direction?
* What the AI got wrong. Show us a real example.
* How you fixed it. How did you notice, and what did you do?

Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.
If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
Live page
The working page, open to anyone. Not a file and not localhost
GitHub repository
It must be public. We read your code from here, so push all of it
Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent
0 of 10 links
Video
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch
Anything we should know? optional
0 of 600 characters
I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script
My video shows my screen, face and voice, and every link opens without signing in

Create a user-friendly and attractive project using those contents

---

# claude response

I'll start by looking at the company data, then build the search page as files you can put straight into your GitHub repo.

The checks pass, but the trial searches show one flaw: a misspelt search like “Kaveriya Tradng” isn't labelled as a close spelling. I'm fixing that now.

I've built your company search page; download `company-search.zip`. It searches names, former names and company numbers with spelling tolerance, filters by state and status, and flags companies that share an exact name. The search checks pass, but **I haven't viewed the page in a browser or on a phone**.

**Submit before 11:59 pm IST today (30 December)**

1. Unzip, run `python3 -m http.server` inside the folder, and open `http://localhost:8000`. Double-clicking `index.html` won't load the data.
2. Push the folder's contents to a public GitHub repo, then turn on Settings → Pages → Deploy from branch → `main`, root.
3. Test the live link in a private window and on your phone. Try a misspelling, an old name, nonsense text, a very long entry and each filter.
4. Export this chat, and every other AI chat you used for this task, as unedited Markdown into an `ai-chats/` folder. Push it and get the share links.
5. Record your video, check all the links, and send. You only get one attempt.

**Understand this before recording**

Trace `bluepeek infra`: `app.js` reads the box, `search.js` cleans the words, allows small spelling differences and ranks the matches, then `app.js` draws the results.

- **A real AI mistake:** my first version found `Kaveriya Tradng` but didn't label it as a close spelling. A trial search showed this, and the fix checks whether the typed words actually appear in the name.
- **A decision to explain:** the search runs in the browser with no server. That's simple and fine for 600 rows, but not for every company in India.
- **What could go wrong:** spelling tolerance can bring up unrelated near-words. Search a few names yourself and see whether the order makes sense.

The task weighs how you steer the AI, and so far you've given me one broad request. After testing, tell me what feels wrong or what you'd change, based on what you actually see. That gives you a better page and your own decisions to talk about.

📦 **Files delivered** · 2026-12-30 16:40
- 📎 **company-search.zip** · ZIP · New
- 📎 **index.html** · company-search · HTML · New
- 📎 **search.js** · company-search · JS · New
- 📎 **app.js** · company-search · JS · New
- 📎 **style.css** · company-search · CSS · New
- 📎 **test.js** · company-search · JS · New
- 📎 **README.md** · company-search · MD · New

---

# claude response

The page itself loaded, but it couldn't read `companies.csv`. The screenshot doesn't show the address bar, so check which of these applies.

**If the address starts with `file:///`**, you opened `index.html` by double-clicking it, and browsers block it from reading the CSV that way. Unzip the download, open a terminal **inside the `company-search` folder** (the one containing `index.html`), and run:

```
python -m http.server 8000
```

Then open `http://localhost:8000` and keep the terminal open. On Mac or Linux, use `python3`. In VS Code, the Live Server extension also works.

**If it already says `localhost`, or it's your live link**, the CSV is probably missing or named differently:

- It must be called exactly `companies.csv`, all lowercase, not `companies (1).csv`.
- It must sit in the same folder as `index.html`.
- If you downloaded the files one by one, you won't have it, because only the zip includes it.

To check, add `/companies.csv` to the end of your site's address. You should see or download the list; a 404 means the file isn't there.

If it still fails, send me a screenshot with the address bar visible, plus any red errors from the browser console (press F12, then Console).

---

# you asked

message time: 2026-12-30 16:44:20

What should i need to do??

---

# claude response

Your next step is to run the page through a local server so it can load the company list. On Windows:

1. Right-click `company-search.zip` and choose **Extract All**.
2. Open the extracted folder until you see `index.html` and `companies.csv` together.
3. Click the folder's address bar, type `cmd` and press Enter. A black window opens.
4. Type `python -m http.server 8000` and press Enter. If it says Python isn't found, try `py -m http.server 8000`.
5. In your browser, go to `http://localhost:8000`. Keep the black window open.

You should see **"600 companies. Type above to search."**

If Python isn't installed, skip this and put the files on GitHub Pages, which you need to do anyway:

1. Create a new **public** repository on GitHub.
2. Choose **Add file → Upload files**, drag in everything *inside* the folder (including `companies.csv`), and commit.
3. Go to **Settings → Pages → Deploy from a branch → main → / (root) → Save**.
4. Wait a minute or two, then open the link shown there.

Once it loads, try `bluepeek infra` and send me a screenshot. The deadline is **11:59 pm IST tonight**, so get it online first and polish afterwards.

---

# you asked

message time: 2026-12-30 16:47:29

recheck the file and make process easier

---

# claude response

I'll change it so the page opens with a double-click, then test it in a browser.

The browser test found a real bug: typing `zzzz` returns 24 matches. I'm fixing that and checking the layout.

No server needed now. Download the new `company-search.zip` (not the old one), then:

1. **Right-click → Extract All.**
2. **Double-click `index.html`.** You should see "600 companies".
3. **Upload to GitHub:** create a public repo, choose **Add file → Upload files**, drag in everything inside the folder (including `data.js`), and commit.
4. **Go live:** **Settings → Pages → Deploy from a branch → main → / (root) → Save.** Your link appears there in a minute or two.

I tested it in a browser by opening the file directly. Search, old names, the empty result and a very long entry worked, with no sideways scrolling at phone width. Still check it on your own phone.

Then finish the submission before **11:59 pm IST**: put your exported chats in `ai-chats/`, record the video, and send once.

Two things worth using in your video:

- **A second real AI mistake:** typing `zzzz` returned 24 companies, because my spelling cleanup shrank it to `z`. The browser test caught it, and short results of that cleanup are now left unchanged.
- **A choice for you:** for `bluepeek infra`, an Amalgamated company ranks above two Active ones because its name is the closer match. Do you want to keep that, or show Active companies first?

📦 **Files delivered** · 2026-12-30 16:47
- 📎 **company-search.zip** · ZIP · Version 2

---
Powered by [AI Exporter](https://saveai.net)