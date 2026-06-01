# 📚 DOM Manipulation Reference - ProQuiz App

This document explains all DOM manipulation techniques used in the ProQuiz application.

## 🎯 Core Concepts

### What is DOM Manipulation?
The Document Object Model (DOM) is a programming interface for HTML documents. DOM manipulation allows JavaScript to:
- Access and modify HTML elements
- Change styles dynamically
- Handle user interactions
- Create/remove elements on the fly

---

## 🔍 1. Element Selection

### getElementById()
```javascript
const startButton = document.getElementById("start-btn");
const questionElement = document.getElementById("question");
```
**Use case**: Select unique elements with an `id` attribute.

### querySelector() / querySelectorAll()
```javascript
const firstButton = document.querySelector('.option-btn');
const allButtons = document.querySelectorAll('.option-btn');
```
**Use case**: Select elements using CSS selectors.

---

## 🏗️ 2. Creating Elements

### createElement()
```javascript
const button = document.createElement("button");
```
**Use case**: Create new HTML elements dynamically.

### appendChild()
```javascript
optionsGrid.appendChild(button);
```
**Use case**: Add created elements to the DOM.

### Example from Quiz App:
```javascript
currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("option-btn");
    optionsGrid.appendChild(button);
});
```

---

## ✏️ 3. Modifying Content

### innerHTML
```javascript
questionElement.innerHTML = currentQuestion.question;
button.innerHTML = answer.text;
```
**Use case**: Set or get HTML content of an element.

### innerText / textContent
```javascript
timeLeftElement.innerText = timeLeft;
scoreText.innerText = `${count}%`;
```
**Use case**: Set or get text content (innerText respects styling, textContent is faster).

---

## 🎨 4. Style Manipulation

### Direct Style Changes
```javascript
nextButton.style.display = "block";
nextButton.style.animation = "fadeUp 0.4s ease forwards";
progressBar.style.width = `${progressPercentage}%`;
circle.style.stroke = strokeColor;
```
**Use case**: Dynamically change CSS properties.

### Display Control
```javascript
startScreen.style.display = "none";
quizScreen.style.display = "block";
```
**Use case**: Show/hide elements.

---

## 🏷️ 5. Class Manipulation

### classList.add()
```javascript
selectedBtn.classList.add("correct");
timerContainer.classList.add("warning");
```
**Use case**: Add CSS classes to elements.

### classList.remove()
```javascript
timerContainer.classList.remove("warning");
```
**Use case**: Remove CSS classes from elements.

### classList.toggle()
```javascript
element.classList.toggle("active"); // Add if absent, remove if present
```

---

## 🎯 6. Event Handling

### addEventListener()
```javascript
startButton.addEventListener("click", () => {
    // Handle click event
});

button.addEventListener("click", selectAnswer);
```
**Use case**: Attach event listeners to elements.

### Event Object
```javascript
function selectAnswer(e) {
    const selectedBtn = e.target; // Get clicked element
    const isCorrect = selectedBtn.dataset.correct === "true";
}
```

---

## 📊 7. Data Attributes

### Setting Data Attributes
```javascript
if (answer.correct) {
    button.dataset.correct = answer.correct;
}
```

### Reading Data Attributes
```javascript
const isCorrect = selectedBtn.dataset.correct === "true";
```

**HTML equivalent:**
```html
<button data-correct="true">Answer</button>
```

---

## 🗑️ 8. Removing Elements

### removeChild()
```javascript
function resetState() {
    while (optionsGrid.firstChild) {
        optionsGrid.removeChild(optionsGrid.firstChild);
    }
}
```
**Use case**: Remove all child elements from a container.

### remove()
```javascript
element.remove(); // Remove element itself
```

---

## 🔄 9. Attribute Manipulation

### setAttribute()
```javascript
circle.setAttribute("stroke-dasharray", `${percentage}, 100`);
```

### getAttribute()
```javascript
const value = element.getAttribute("data-score");
```

### disabled Property
```javascript
button.disabled = true; // Disable button
button.disabled = false; // Enable button
```

---

## 💾 10. LocalStorage API

### Saving Data
```javascript
const scores = [{ name: "Player", score: 5 }];
localStorage.setItem('quizScores', JSON.stringify(scores));
```

### Retrieving Data
```javascript
const scores = JSON.parse(localStorage.getItem('quizScores')) || [];
```

### Removing Data
```javascript
localStorage.removeItem('quizScores');
localStorage.clear(); // Clear all
```

---

## ⏱️ 11. Timers

### setInterval()
```javascript
timer = setInterval(() => {
    timeLeft--;
    timeLeftElement.innerText = timeLeft;
    
    if (timeLeft <= 0) {
        clearInterval(timer);
    }
}, 1000);
```
**Use case**: Execute code repeatedly at fixed intervals.

### setTimeout()
```javascript
setTimeout(() => {
    circle.setAttribute("stroke-dasharray", `${percentage}, 100`);
}, 100);
```
**Use case**: Execute code once after a delay.

### clearInterval()
```javascript
clearInterval(timer); // Stop the interval
```

---

## 🔄 12. Array Methods with DOM

### forEach()
```javascript
Array.from(optionsGrid.children).forEach(button => {
    if (button.dataset.correct === "true") {
        button.classList.add("correct");
    }
    button.disabled = true;
});
```

### Array.from()
```javascript
Array.from(optionsGrid.children) // Convert HTMLCollection to Array
```

---

## 🎬 13. Animation Techniques

### CSS Animation via JavaScript
```javascript
button.style.animation = `fadeUp 0.4s ease forwards ${index * 0.1}s`;
button.style.opacity = "0";
```

### Animated Counter
```javascript
let count = 0;
const counter = setInterval(() => {
    count++;
    scoreText.innerText = `${count}%`;
    if (count >= percentage) clearInterval(counter);
}, interval);
```

---

## 📝 Complete Example: Dynamic Quiz Question

```javascript
function showQuestion() {
    // 1. Clear previous content
    while (optionsGrid.firstChild) {
        optionsGrid.removeChild(optionsGrid.firstChild);
    }
    
    // 2. Get current question
    let currentQuestion = questions[currentQuestionIndex];
    
    // 3. Update text content
    questionElement.innerHTML = currentQuestion.question;
    scoreTracker.innerText = `Question ${currentQuestionIndex + 1} / ${questions.length}`;
    
    // 4. Update progress bar style
    const progressPercentage = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
    
    // 5. Create and append option buttons
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("option-btn");
        button.style.animation = `fadeUp 0.4s ease forwards ${index * 0.1}s`;
        
        // 6. Set data attribute
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        
        // 7. Add event listener
        button.addEventListener("click", selectAnswer);
        
        // 8. Append to DOM
        optionsGrid.appendChild(button);
    });
}
```

---

## 🎯 Best Practices

1. **Cache DOM references**: Store frequently accessed elements in variables
   ```javascript
   const button = document.getElementById("btn"); // Good
   // vs
   document.getElementById("btn").style.color = "red"; // Repeated lookups
   ```

2. **Use event delegation** for dynamic elements:
   ```javascript
   optionsGrid.addEventListener("click", (e) => {
       if (e.target.classList.contains("option-btn")) {
           // Handle click
       }
   });
   ```

3. **Minimize reflows**: Batch DOM changes together

4. **Use DocumentFragment** for multiple insertions:
   ```javascript
   const fragment = document.createDocumentFragment();
   // Add multiple elements to fragment
   container.appendChild(fragment); // Single reflow
   ```

5. **Clean up event listeners** when removing elements

---

## 🚀 Performance Tips

- Use `textContent` instead of `innerHTML` when setting plain text
- Cache DOM queries in variables
- Use CSS classes instead of inline styles when possible
- Debounce/throttle frequent events (scroll, resize)
- Use `requestAnimationFrame` for smooth animations

---

## 📖 Additional Resources

- [MDN Web Docs - DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [JavaScript.info - DOM](https://javascript.info/document)
- [W3Schools - JavaScript HTML DOM](https://www.w3schools.com/js/js_htmldom.asp)

---

**Happy coding! 🎉**
