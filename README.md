🛍 React Native Shopping App — Documentation
📖 Project Overview

This project is a shopping application built with React Native and TypeScript that demonstrates:

✔ Authentication Flow
✔ State Management using Redux Toolkit
✔ Persistent Storage using AsyncStorage
✔ Cart & Order Management
✔ Navigation using React Navigation
✔ Clean Architecture & Reusable Components

The application fetches product data from a public API and allows users to browse, view details, add products to cart, and place orders. Certain actions such as Add to Cart require authentication.

🧠 Core Concepts
Authentication Rule

Users can browse products without login

Users must login only when adding a product to cart

Login is handled via a modal popup

After login:
✔ The modal closes automatically
✔ The product is immediately added to cart

✨ Key Features
🔐 Authentication

Mock user credentials:

Email: test@zignuts.com 
Email: practical@zignuts.com
Password: 123456


Includes:

✔ Redux-powered authentication
✔ Persistent session stored in AsyncStorage
✔ Auto login when app restarts
✔ Logout clears session + cart only
✔ Order history remains intact

🛍 Product List

Fetches data from:

https://fakestoreapi.com/products


Displays:

Product Image

Title

Price

UI:

✔ 2-column optimized list
✔ Memoized rendering
✔ Loading & error states handled

📄 Product Details

Shows:

✔ Image
✔ Title
✔ Description
✔ Price

Includes Add to Cart button with login-gate behavior.

🛒 Cart

Features include:

✔ View added products
✔ Increase quantity
✔ Decrease quantity
✔ Remove product
✔ Dynamic total calculation
✔ Cart stored in AsyncStorage
✔ Cart badge count in header

If user is NOT logged-in:

➡ Cart screen remains accessible
➡ Shows message: “Please login to view your cart”

(No crash, no forced redirect.)

🧾 Orders

When placing an order:

An order object is created containing:

{
 "id": "uuid",
 "date": "timestamp",
 "items": [...],
 "total": 123
}


✔ Saved in AsyncStorage
✔ Cart is cleared
✔ Redirected to Order History screen

Order History:

✔ Lists all past orders
✔ Sorted newest first
✔ If user logged-out → shows login message

🧭 Navigation Flow
Product List
   ↓
Product Details
   ↓
Add to Cart
   ↓
Cart
   ↓
Place Order
   ↓
Order History


If NOT logged in while adding to cart:

Add to Cart → Login Modal → Login Success → Product Added

🏗 Architecture & Folder Structure
src
 ├── assets/          # images, svg
 ├── components/      # reusable UI components
 ├── feature/         # Redux slices
 │    ├── auth/
 │    └── cart/
 ├── hooks/
 ├── navigation/
 ├── screens/
 │    ├── product-list/
 │    ├── product-detail/
 │    ├── cart/
 │    └── order-history/
 ├── services/        # API + helpers
 ├── storage/         # AsyncStorage handlers
 ├── utils/
 └── store/

🧠 State Management
Redux Toolkit Slices
Auth Slice

Handles:

loginStart

loginSuccess

loginFailure

restoreSession

logout

State:

isAuthenticated
token
user
loading
error

Cart Slice

Actions:

addToCart

increaseQty

decreaseQty

removeFromCart

clearCart

Selectors

Used for optimized reads:

selectCartItems

selectCartCount

selectCartTotal

💾 Persistent Storage

Using AsyncStorage

Key	Purpose
AUTH_SESSION	Logged-in user info
APP_CART	Saved cart items
APP_ORDERS	Order history
🔐 Logout Behaviour

When user logs out:

✔ Redux auth reset
✔ Redux cart cleared
✔ Auth session removed
✔ Cart storage removed
✔ Order history remains

Logout button is shown only when logged-in.

🧩 Reusable Components
Component	Description
AppHeader	Reusable header with icons & badge
ProductCard	Product grid card
LoginModal	Authentication popup
CartItemCard	Cart row item
HeaderAction	Icon + badge handler
🎨 UI & Performance Notes

✔ Glassmorphism support in header
✔ Optimized FlatList
✔ Avoid unnecessary re-renders
✔ Components memoized where required
✔ Hooks abstract logic out of UI
✔ Safe error handling everywhere

🛠 Tech Stack

React Native

TypeScript

Redux Toolkit

React Navigation

AsyncStorage

Axios

▶️ Setup & Run
Install dependencies
npm install


or

yarn install

Start Metro
npm start

Run on Android
npm run android

Run on iOS
cd ios && pod install && cd ..
npm run ios

🔑 Login Test Users
Email: test@zignuts.com
Password: 123456


or

Email: practical@zignuts.com
Password: 123456

🧪 Edge Cases Handled

✔ API failure
✔ Invalid login
✔ Add-to-cart retry after login
✔ Prevent negative qty
✔ Persisted cart & auth
✔ State reset on logout
✔ Modal auto-close
✔ Screens still accessible while logged-out

📌 Future Enhancements

🔹 Dark mode
🔹 Profile module
🔹 Wishlist feature
🔹 API-based authentication
🔹 Unit tests
🔹 Deep linking
🔹 Animations

👨‍💻 Purpose

This project was implemented as a React Native Practical Assessment to showcase:

✔ Best-practice folder structure
✔ Predictable & scalable state management
✔ Persistent user session
✔ Secure action-gated login
✔ Clean UI with reusable components
✔ Performance awareness