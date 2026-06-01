# 🧠 ProQuiz - Interactive JavaScript Quiz App

A modern, interactive quiz application built with vanilla JavaScript, featuring DOM manipulation, animations, and local storage for score tracking.

## 🚀 Live Demo

**[Play Quiz Now →](https://garvpatel14.github.io/quiz-app/)**

## 🎯 Features

- **Interactive UI**: Smooth animations and modern glassmorphism design
- **Timer System**: 15-second countdown per question with visual warnings
- **Score Tracking**: Real-time progress bar and score calculation
- **Leaderboard**: Top 5 scores saved in localStorage
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **DOM Manipulation**: Dynamic content rendering and event handling

## 💻 Run Locally

1. Clone this repository
2. Open `index.html` in any modern web browser
3. No build process or server required!

## 📸 Screenshots

### Start Screen
![Start Screen](screenshots/start-screen.png)
*Enter your name to begin the quiz*

### Quiz Interface
![Quiz Screen](screenshots/quiz-screen.png)
*Answer questions with a 15-second timer*

### Results & Leaderboard
![Score Screen](screenshots/score-screen.png)
*View your score and compete on the leaderboard*

## 🛠️ Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with glassmorphism, gradients, and animations
- **JavaScript (ES6+)**: DOM manipulation, event handling, and localStorage
- **Font Awesome**: Icons for enhanced UI
- **Google Fonts**: Outfit font family

## 📋 DOM Manipulation Techniques

This app demonstrates various DOM manipulation methods:

### Element Selection
```javascript
document.getElementById()
document.querySelector()
```

### Dynamic Content Creation
```javascript
document.createElement()
element.appendChild()
element.innerHTML
```

### Event Handling
```javascript
addEventListener('click', callback)
```

### Class Manipulation
```javascript
element.classList.add()
element.classList.remove()
```

### Style Manipulation
```javascript
element.style.property = value
element.style.display = 'block'
```

### Data Attributes
```javascript
element.dataset.correct
```

### LocalStorage API
```javascript
localStorage.setItem()
localStorage.getItem()
JSON.parse() / JSON.stringify()
```

## 🎮 How It Works

### 1. Start Screen
- User enters their name (optional, defaults to "Anonymous")
- Click "Start Quiz" to begin

### 2. Quiz Flow
- 5 coding-related questions
- 15 seconds per question
- Timer turns red when ≤5 seconds remain
- Select an answer to see if it's correct/incorrect
- Progress bar shows completion status

### 3. Score Screen
- Animated circular progress showing percentage
- Final score display
- Leaderboard with top 5 scores
- Option to play again

## 📁 Project Structure

```
quiz-app/
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── script.js           # Quiz logic and DOM manipulation
├── server.js           # Optional backend (not required)
├── package.json        # Dependencies (for optional backend)
└── README.md           # Documentation
```

## 🔧 Key Functions

| Function | Purpose |
|----------|---------|
| `startQuiz()` | Initializes quiz state |
| `showQuestion()` | Renders current question and options |
| `startTimer()` | Begins 15-second countdown |
| `selectAnswer()` | Handles answer selection and validation |
| `showScore()` | Displays final results with animation |
| `saveScoreAndFetchLeaderboard()` | Manages localStorage leaderboard |

## 🎨 Design Features

- **Glassmorphism**: Frosted glass effect with `backdrop-filter`
- **Gradient Animations**: Animated background gradients
- **Smooth Transitions**: CSS transitions and keyframe animations
- **Responsive Layout**: Flexbox and grid for adaptive design
- **Color Coding**: Green for correct, red for incorrect answers

## 💾 Data Persistence

Scores are stored in browser's localStorage:
```javascript
{
  name: "Player Name",
  score: 4,
  total: 5
}
```

Top 5 scores are maintained and sorted by score (descending).



## 📝 Quiz Questions

Currently includes 5 questions covering:
- React Virtual DOM
- JavaScript data types
- Strict mode
- Type coercion (typeof NaN)
- CSS glassmorphism

Questions can be easily modified in `script.js` by editing the `questions` array.

## 🚀 Future Enhancements

- [ ] Add more question categories
- [ ] Difficulty levels (Easy, Medium, Hard)
- [ ] Sound effects for correct/incorrect answers
- [ ] Share score on social media
- [ ] Dark/Light theme toggle
- [ ] Question shuffle for randomization

## 👨‍💻 Author

Built as a demonstration of interactive JavaScript and DOM manipulation techniques.

## 📄 License

This project is open source and available for educational purposes.

---

**Enjoy the quiz! 🎉**
