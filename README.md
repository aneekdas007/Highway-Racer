# 🏎️ Highway Racer

A browser-based 2D car racing game built using **HTML, CSS, and Vanilla JavaScript**. Dodge incoming traffic, collect coins, accelerate through the highway, and try to beat your high score!

🌐 **Live Demo:** [Highway Racer](https://highway-racer-two.vercel.app/)

## 🎮 Gameplay

- Choose your car from a collection of 11 different cars.
- Navigate through incoming traffic while avoiding collisions.
- Collect coins to earn additional points.
- Accelerate and brake to control your driving speed.
- Challenge yourself as the game gradually increases in difficulty.
- Keep track of your current score and personal best.

## 🕹️ Controls

| Key | Action |
|---|---|
| ← Left Arrow | Move left |
| → Right Arrow | Move right |
| ↑ Up Arrow | Accelerate |
| ↓ Down Arrow | Brake |
| Enter | Proceed / Start the game |

## ✨ Features

- **Car Selection:** Choose your preferred vehicle before starting.
- **Dynamic Traffic:** Randomly generated incoming vehicles.
- **Coin Collection:** Collect coins to increase your score.
- **Progressive Difficulty:** Traffic generation and game speed increase as you progress.
- **Collision Detection:** Detects collisions between the player's car and incoming traffic.
- **High Score Tracking:** Saves your best score using browser Local Storage.
- **Canvas Rendering:** Uses HTML5 Canvas for rendering the game environment and gameplay elements.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- HTML5 Canvas API
- Browser Local Storage

## 📁 Project Structure

```text
Highway-Racer/
│
├── index.html
├── style.css
├── script.js
│
└── images/
    ├── logo.png
    ├── road.png
    ├── coin.png
    ├── car1.png
    ├── car2.png
    ├── ...
    └── car11.png
```

## 🚀 Getting Started

To run the game locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   ```

2. Navigate to the project directory:

   ```bash
   cd YOUR_REPOSITORY
   ```

3. Open `index.html` in your browser.

No additional dependencies, installations, or build tools are required.

## 💾 High Score Storage

The game uses the browser's `localStorage` to save the highest score under the key `carScore`.

This allows the high score to persist across browser sessions on the same browser and origin.

## 🌐 Live Deployment

The project is deployed on Vercel.

**Play here:** https://highway-racer-two.vercel.app/

---

*Built with HTML, CSS, and JavaScript.*
