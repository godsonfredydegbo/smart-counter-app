# Smart Counter App

A simple REACT-based interactive counter application built to practice core concepts such as state management, props, and event handling.

## Features

- Increment counter (+1)
- Decrement counter (-1)
- Reset counter to 0
- Warning message when the counter exceeds 10
- Dynamic text color change based on user input
- Real-time UI updates using REACT state

## What I Learned

This project helped me understand:
- How `useState` works in REACT
- How state updates trigger UI re-rendering
- How to pass data between components using props
- How to handle events like `onClick` and `onChange`
- Component reusability in REACT

## Project Structure

- `App.jsx` -> main logic and state management
- `Button.jsx` -> reusable button component

## Future Improvements

- Prevent counter from going below 0
- Add animations when counter changes 
- Add color preset buttons (red, blue, green)
- Improve input validation for color input 
- Add a "Validate" button to confirm color changes
- Apply color change only after validation (not on typing)
- Convert user input automatically to lowercase
- Reject invalid color inputs with an error message
- Add dark/light mode toggle
- Separate components further (Counter, Input, Display)
- Add unit tests for core functions

## Tech Stack

- REACT
- JavaScript (ES6+)
- Tailwind CSS and DaisyUI
- Git & GitHub

## Goal of the Project

The goal of this project is to strengthen fundamental REACT concepts before moving on to more advanced topic like `useEffect`, API handling, and state management libraries.

---

Made for learning purposes