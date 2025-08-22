
# 🌊 Wave Simulator React

An interactive React-based learning module to visualize and understand wave phenomena. Users can adjust amplitude and frequency, view real-time wave animations, read educational content, and test their knowledge with a quiz.

---

## 🚀 Features

- **Wave Simulator:** Real-time animated wave using HTML5 Canvas, with adjustable amplitude and frequency.
- **Responsive UI:** Modern, mobile-friendly design with creative CSS animations.
- **Educational Content:** Brief explanation of wave types and properties.
- **Quick Quiz:** Simple quiz to reinforce learning.

---

## 🧑‍💻 Code Description & Approach

### 1. App Structure

- `App.js`: Main component. Manages amplitude and frequency state, renders controls, simulator, content, and quiz.
- `WaveSimulator.js`: Canvas-based component. Draws a sine wave using amplitude and frequency props, animates the wave using `requestAnimationFrame`.
- `App.css`: Styles for layout, responsiveness, and creative animations.

### 2. Approach

- **State Management:** Uses React's `useState` to control amplitude and frequency, which are passed as props to the simulator.
- **Wave Animation:** The canvas draws a sine wave, recalculating points each frame for smooth animation. The wave updates in real-time as controls change.
- **Responsiveness & Creativity:** CSS media queries and keyframe animations ensure the app looks great on all devices. Controls and content are styled for clarity and engagement.
- **Learning Experience:** The educational section and quiz are designed to reinforce key concepts interactively.

---

## 📦 Installation & Usage

### Prerequisites
- Node.js and npm

### Steps
1. Clone the repository:
   ```bash
   git clone https://github.com/harshloya24/WAVE-SIMULATOR-REACT.git
   ```
2. Navigate to the project folder:
   ```bash
   cd wave-simulator-react
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm start
   ```

---

## 📁 Project Structure

```
wave-simulator-react/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   ├── WaveSimulator.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

---

## 📝 License
This project is for educational purposes only.
