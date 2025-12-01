# Pay Calculator - React Native (Assignment 2)

Pay calculator app written in **React Native** using **Expo**, based on Assignment 1.

## What it does

- Input **hours worked**
- Input **hourly rate**
- Input **tax rate** (decimal like `0.20` for 20%)
- Calculates:
  - Base pay (up to 40 hours)
  - Overtime pay (over 40 hours at 1.5x rate)
  - Total pay (base + overtime)
  - Tax on **total pay** (base + overtime), as required in Assignment 2.

There is also:

- A **Clear** button to reset everything.
- An **About** dialog that shows my name and student ID.

## How to run (Android emulator with Expo)

1. Install dependencies in the project folder:

   npm install

2. Start Expo:

   npm start

3. In the Expo Dev Tools, choose **Run on Android device/emulator**.

The **entry file** is `index.js`, which registers the `App` component as the main app.  
The UI and calculation logic live in `App.js`.
