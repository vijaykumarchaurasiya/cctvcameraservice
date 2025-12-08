# Vijay Electronics Website

This is the complete source code for the Vijay Electronics Unnao website.

## Features Included
- **Home, Products, Services, Contact Pages**
- **Mobile Responsive Design**
- **Dark/Light Mode Toggle**
- **AI Chat Widget (Simulated)**: Replies to "Price", "CCTV", "Location", etc.
- **SEO Optimized**: Meta tags, sitemap.xml, robots.txt included.
- **Contact Form**: Ready for Formspree integration.

## How to Setup

### 1. Contact Form (Email)
To get emails when someone fills the contact form:
1. Go to [Formspree.io](https://formspree.io) and sign up (Free).
2. Create a **New Form**.
3. Copy the **Endpoint URL** (it looks like `https://formspree.io/f/xnq.....`).
4. Open `contact.html` in a code editor (or Notepad).
5. Find the line: `<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">`
6. Replace `YOUR_FORM_ID` with your actual form ID from Formspree.

### 2. Hosting on GitHub Pages
1. Upload all these files to your GitHub repository `vijayelectronic/hup` (or your chosen repo).
2. Go to Repository Settings -> Pages.
3. Select `main` branch and `/root` folder.
4. Save source. Your site will be live at `https://vijayelectronic.github.io/`.

### 3. Images
Currently, the site uses high-quality placeholder images from Unsplash.
To use your own images:
1. Put your photos in an `img` folder.
2. Change the `src="https://..."` in the HTML files to `src="img/your-photo.jpg"`.

### 4. AI Chat Bot
The current chat bot in `script.js` is a **Simulation** that runs in the browser. It answers common questions instantly.
If you want to use **Botpress** or **Vapi** (Voice AI):
1. Sign up on their website.
2. They will give you a `<script>` tag.
3. Paste their script into `index.html` before the `</body>` tag.
4. Remove the `<script src="script.js"></script>` line if you don't want the simple bot anymore.

## Customizing the AI Responses
You can edit `script.js` to change the answers. Look for the `botResponses` list:
```javascript
{
    keywords: ['price', 'rate'],
    response: "New price message here..."
}
```
