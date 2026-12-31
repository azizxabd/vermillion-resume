# Vermillion Resume

A one-page resume website with a matching PDF. Edit one text file, and that's it: nothing to install, nothing to build.

![The sample resume: a red header, then jobs with small illustrations beside them](docs/screenshot.png)

- **Made for people and AI agents.** Edit it yourself, or [let your agent build it](#let-your-ai-agent-build-it).
- **One file to edit.** All your text and settings are in [`resume.js`](resume.js).
- **Six colour themes**, or use your own colours. Text stays readable whichever you pick.
- **Small visuals** beside your work: pictures, drawings, bars, curves and connected parts.
- **A real PDF.** Selectable text in reading order, so hiring software can read it. Letter or A4.
- **Works on phones**, works offline, and has no trackers.

## Let your AI agent build it

Using Claude Code, Codex, Cursor or another coding agent? It can do the whole thing.

1. Click **Use this template** at the top of this page, then **Create a new repository**. Copy it to your computer (**Code**, then **Download ZIP**, or `git clone`).
2. Put your current resume in the folder as a PDF, Word or text file. Your agent keeps it out of git, but don't upload it to GitHub yourself. Add a photo if you want one.
3. Open your agent in that folder and paste this:

```text
Build my resume with this template. Read AGENTS.md first and follow it.
My current resume is in this folder. Ask me about anything that is missing or unclear.
```

No resume yet? Replace the second line with a few sentences about your jobs, studies and skills.

Your agent will ask a few questions, fill in the template, check the result and show it to you. [`AGENTS.md`](AGENTS.md) tells it not to invent anything, and to ask before it puts anything online. Still read every line yourself before you share it.

## Do it yourself

### 1. Get a copy

Click **Use this template** at the top of this page, then **Create a new repository**. No button? Use **Fork** instead.

To work on your computer, click **Code**, then **Download ZIP**, and unzip it.

### 2. Add your details

Open `resume.js` in any text editor, or click it on GitHub and then the pencil icon. Replace the sample text with yours:

```js
name: "Robin Vale",
intro: "Robotics engineer in Portland. I build machines that...",
email: "robin@example.com",
```

Double-click `index.html` to see the result. Refresh it after each change.

Prefer to start nearly empty? Copy [`examples/blank.js`](examples/blank.js) over the contents of `resume.js`.

Then open `index.html` and change the three marked lines at the top. They set what people see when your link is shared on LinkedIn or Slack.

### 3. Pick a look

Add `?customize` to the end of the address in your browser:

```
index.html?customize
```

A panel opens where you can try themes, colours and fonts. When you like it, press **Copy settings** and paste over the same lines in `resume.js`.

![The six themes: vermillion, cobalt, forest, plum, marigold and graphite](docs/themes.png)

### 4. Put it online, free

1. In your repository on GitHub, open **Settings**, then **Pages**.
2. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
3. After a minute or two your resume is at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

Every change you save to `main` updates the site.

> **Before you publish:** the site is public, and so is everything in a public repository. Leave out your phone number and home address if you don't want them online.

## Save the PDF

Press **Download PDF** on the page. In the window that opens:

1. Set **Destination** to **Save as PDF**.
2. Under **More settings**, turn on **Background graphics** if the header is not coloured, and turn off **Headers and footers**.

Chrome and Edge give the best result. For a shorter PDF with no pictures, set `visualsInPdf: false`.

To have the button download a finished file instead, put `resume.pdf` in this folder and set `pdfFile: "resume.pdf"`.

## Something wrong?

| What you see | What to do |
| --- | --- |
| "resume.js has a typo" | Usually a missing comma or quote near your last change. Press F12 and open **Console** for the line number. |
| A yellow box at the top | It lists what to fix, such as a picture it can't find. It only shows on your own computer. |
| A picture works on your computer but not online | Capital letters must match exactly: `Me.JPG` and `me.jpg` are different files online. |
| Your change isn't online yet | Wait a minute or two, then refresh with Ctrl+Shift+R (Cmd+Shift+R on a Mac). |

## More options

[**docs/CUSTOMIZING.md**](docs/CUSTOMIZING.md) explains every setting, with an example of each visual.

| File | What it's for |
| --- | --- |
| `resume.js` | Your text and settings |
| `AGENTS.md`, `CLAUDE.md` | Instructions for AI agents |
| `images/` | Your photo and pictures |
| `index.html` | Page title and link preview (three lines) |
| `js/themes.js` | Colour themes |
| `js/illustrations.js` | Drawings |
| `css/style.css` | Sizes and spacing |

## License

The template is under the [MIT License](LICENSE): use it, change it and share it freely. The Stoke and Habibi fonts, by Sorkin Type, are under the SIL Open Font License, included in [`fonts/`](fonts).
