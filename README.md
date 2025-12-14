# Reddit Nuke (Chrome Extension) ☢️

**Hi, I'm Edoardo Camerinelli.** 👋

I built this tool because I needed a way to wipe my Reddit comment history, but I couldn't find a solution that actually worked.

Reddit makes it intentionally difficult to mass-delete comments (no "Select All" button, strict rate limits). Existing scripts were either broken, too complex, or unsafe.

So I built **Reddit Nuke**. It's a simple, local Chrome Extension that automates the entire process. It handles the clicking, the waiting, and the pagination for you.

It’s open source, runs entirely on your browser, and respects your privacy.

---

## 🛠️ Installation

Since this is a personal open-source project, it's not on the Chrome Web Store. Installing it takes 30 seconds:

1.  **Download:** Click the green **Code** button above -> **Download ZIP**. Unzip it.
2.  **Open Chrome:** Go to `chrome://extensions`.
3.  **Developer Mode:** Toggle the switch in the top-right corner to **ON**.
4.  **Load:** Click **Load unpacked** (top-left) and select the folder you just unzipped.

That's it. You'll see the ☢️ icon in your toolbar.

---

## 🚀 Usage

1.  **Navigate:** Click the extension icon and hit **"Go to Comments Page ➜"**.
2.  **Start:** Once on your profile, click the icon again and press **"START NUKE"**.
3.  **Relax:** The tool will turn comments red and delete them one by one. It automatically detects rate limits (pausing if needed) and moves to the next page when done.

To stop it, just click the icon and press **STOP**.

---

## 🔒 Privacy & Safety

*   **Local Execution:** The code runs 100% on your machine.
*   **No Data Collection:** I don't see your data, your passwords, or your cookies.
*   **Safe Rates:** The "Turbo Mode" is designed to go as fast as possible without triggering a Reddit ban, automatically cooling down if a 429 error occurs.

---

## 📬 Contact

If you found this useful or have any feedback, feel free to reach out:
📧 **edoardo.camerinelli@usi.ch**

---
*License: MIT*
