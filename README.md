# Phone Hunter - Premium Device Explorer

This project is a visually appealing and user-friendly web application to search for phone specifications. 

## Features
- **Search Functionality**: Users can easily search for phones by text input (e.g. "oppo", "samsung", "apple").
- **Grid Layout**: Displays searched phones in a neatly designed grid. Only shows up to 12 phones by default with a "Show All" button appearing if more results are available.
- **Detailed Specifications**: Clicking "Show Details" on a phone card pops up a modal box displaying complete, detailed phone specifications retrieved directly from the API.
- **Modern UI**: Dark-themed user interface utilizing vibrant neon colors, modern typography (Outfit and Inter from Google Fonts), and premium glassmorphism effects.

## How It's Built (JS Functionalities Used)
- **DOM Manipulations**: Utilized vanilla JS to select DOM elements (`getElementById`, `classList` modifications).
- **Asynchronous Fetch API**: Used `async/await` and `fetch` to securely request data from `https://openapi.programming-hero.com/api/phones?search=` and `https://openapi.programming-hero.com/api/phone/` APIs.
- **Template Literals**: Employed string literals to dynamically generate HTML structures for grid cards and the specification modal.
- **Event Listeners**: Handled user interactions like button clicks and "Enter" keyboard presses using `addEventListener`.

## Video Walkthrough
*(Self-recorded video demonstrating all the functionalities such as searching, viewing details on cards, accessing all phones, and site navigation will be attached below.)*

## Hosted link
Because this was generated locally, you can host these files on Vercel or GitHub Pages easily, zero config needed!

Have fun phone hunting! 
