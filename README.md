# 🎭 Opposite Prompt Generator

A fun and creative AI web app that transforms any image prompt into its **semantic opposite** — flipping key attributes like **age, gender, style, mood, setting, and subject matter** — and then generates the corresponding image using the [Pollinations API](https://pollinations.ai/).

**🌐 Live Demo:** [https://opposite-prompt-generator.pollinations.app](https://opposite-prompt-generator.pollinations.app)

---

## ✨ Features

✅ Enter any creative image prompt  
✅ Automatically generate its **opposite meaning** using the Pollinations Text API  
✅ Generate an **AI image** of the transformed prompt using the Pollinations Image API  
✅ Simple, fast, and fully **frontend-based (no backend required)**  


---

## 🧠 Example Transformations

| Input Prompt | Opposite Prompt (Generated) |
|---------------|-----------------------------|
| "happy young woman in summer dress" | "sad elderly man in winter coat" |
| "bright sunny beach" | "dark rainy forest" |
| "cute fluffy puppy" | "fierce scaly dragon" |

---

## 🧩 Tech Stack

- **Frontend:** React + Tailwind CSS  
- **API:** [Pollinations Text & Image APIs](https://pollinations.ai/)  

---

## ⚙️ Installation & Setup

Clone the repo and install dependencies:

```bash
git clone https://github.com/pollinations/opposite-prompt-generator.git
cd opposite-prompt-generator
npm install
```
---


Run the development server:
```bash
npm run dev
```

Open in your browser:
```bash
http://localhost:5173
```
---

## Ideas for Future Enhancements

- 🎨 Toggle between original and opposite image
- 💾 Download button for generated images
- 🧬 Add creativity slider (strength of “opposite”)
- 🌍 Multi-language prompt support
- 💫 Save prompt history locally

---

## 🧑‍💻 Author
> Ankit Anand
- 💼 [LinkedIn](https://www.linkedin.com/in/ankit-anand-mastery/)
- 🐦 [X / Twitter](https://x.com/Ank17_Developer)

## Hosting

The production site is [`opposite-prompt-generator.pollinations.app`](https://opposite-prompt-generator.pollinations.app/). GitHub Actions builds the `production` branch and publishes `dist` through Pollinations Sites.

Visitors connect their own Pollinations accounts. For registered App Key attribution, set the public `VITE_POLLINATIONS_APP_KEY` at build time and register the exact callback URL `https://opposite-prompt-generator.pollinations.app/` in Enter.

Originally contributed by [@AnkitAnandMastery17](https://github.com/AnkitAnandMastery17) in [pollinations/pollinations#4633](https://github.com/pollinations/pollinations/pull/4633).
