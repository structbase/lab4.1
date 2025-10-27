# Lab4.1 JavaScript Variables and Functions

## Overview

This assignment focuses on creating flexible and reusable JavaScript functions to handle string manipulation, mathematical calculations, and conditional logic. The tasks are designed to improve ability to:

-   Manipulate variables for mathematical and string operations
-   Write functions with multiple parameters and return values
-   Use conditional logic to make functions dynamic
-   Refactor code for readability and reusability

The assignment contains **four tasks**:

1. **Flexible String Manipulation**: Create a function that formats a full name in the format `lastName, firstName` with proper capitalization and input validation.
2. **Mathematical Operations**: Write a function that calculates the total cost of items including tax and validates numeric inputs.
3. **Conditional Logic**: Create a function that checks eligibility for a program based on age and employment status.
4. **Refactoring for Reusability**: Enhance the total cost function to include an optional discount parameter and calculate the total accordingly.

Each task is implemented in a way that ensures reusability, maintainability, and dynamic behavior based on user inputs.

---

## Reflection Questions

---

### **1. How did you approach creating more flexible functions with parameters?**

I first identified the values that vary—like names, prices, tax rates, or employment status—and exposed them as parameters. Then I added sensible defaults (e.g., discount=0) so the function works out‑of‑the‑box while still being customizable.

---

### **2. What challenges did you face while incorporating conditional logic in your functions?**

The main difficulty was preventing overlapping conditions and covering every case, so I carefully ordered the checks (e.g., “over 18 and employed” before “over 18 but unemployed”). I also handled edge cases such as missing inputs or zero values to avoid runtime errors.

---

### **3. How does refactoring improve the readability and maintainability of your code?**

Refactoring breaks complex logic into clear, small steps—like computing a subtotal before applying tax—making the flow easier to follow. It also modularizes the code, so adding or tweaking features (e.g., discounts) can be done without touching the core logic.

---

### **References**

-   [MDN Web Docs – JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) – consulted for built-in methods and syntax guidance.

---
