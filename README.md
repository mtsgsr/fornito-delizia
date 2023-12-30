# Fornito Delizia

On this website, users can order one or more pizzas from a menu without creating an account, just using their names

## Features

- Requires **no user account** and no login; just their names before using the app
- The menu is **loaded from an Rest API** from a **supabase db**
- Users can add **multiple pizzas to a cart** before ordering
- Ordering requires just the **user's name**, **phone number** and **address**
- User's can mark their order as **priority** for an additional 20% of the cart price
- Orders are made by **sending a POST request** with the order data (user data + selected pizzas) to the db via the Rest API
- Payments are made on delivery, so **no payment processing** is necessary
- Each order will get a **unique ID** that should be displayed, so the **user can later look up their order** based on the ID
- Users can **update their order** and add priority even after ordering. The update is made by **sending a PATCH request** to the db via the Rest API

## Built with

- TypeScript
- React
- TailwindCSS
- React router
- Redux (React redux & redux toolkit)
