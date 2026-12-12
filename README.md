# നാടൻ ഭക്ഷണം
**Author: Adwaidh MT**

A React restaurant portfolio demo with 45 dishes, sample prices in Indian rupees, menu search, category and offer filters, and a cart saved in the browser. Checkout is a simulation: no payment, real order, or personal information is sent.

## Run in VS Code on Windows
1. Extract the ZIP. Open the **Nadan-Bhakshanam** folder containing `package.json`.
2. Open **Terminal → New Terminal**. Use Node.js 22.12 or newer.
3. Run:

   ```powershell
   npm.cmd install
   npm.cmd run dev
   ```

4. Open the **Local** URL printed in the terminal. Later, only the second command is needed.
   Use `npm.cmd test` to check menu and cart logic.

## Edit
- `src/menu.js` lists dishes, prices, categories, and optional offer prices.
- `src/main.jsx` contains the menu UI and the cart modal.
- `src/cart.js` calculates quantity, totals, and offer savings.
- `src/style.css` controls the layout and image styles.
- `src/assets/` contains illustrative food photography (shared by some related dishes) and a Malayalam font. These are sample images, not restaurant photographs.
