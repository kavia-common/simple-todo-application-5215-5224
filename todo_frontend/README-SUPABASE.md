IMPORTANT: Supabase Configuration for Todo Frontend

1) Environment variables (Create React App requires REACT_APP_ prefix)
Create simple-todo-application-5215-5224/todo_frontend/.env with:
REACT_APP_SUPABASE_URL=https://cnprtqryliradvuubnhz.supabase.co
REACT_APP_SUPABASE_KEY=eyJhbGciOiJIUzI1NiIs...
REACT_APP_SITE_URL=http://localhost:3000

2) Install dependencies
npm install

3) Run the app
npm start

4) Supabase Authentication URL configuration (Dashboard)
- Authentication > URL Configuration
  - Site URL: your production domain or http://localhost:3000 for dev
  - Redirect URLs:
    - http://localhost:3000/**
    - https://yourapp.com/**

5) Database schema and RLS
See assets/supabase.md for tables (public.todos), triggers, and RLS policies.
Use SupabaseTools to:
- List tables
- Create public.todos if missing
- Apply SQL for function, trigger, RLS and policies

6) Where the client is configured
- src/utils/supabase.js (client + auth helpers)
- src/utils/getURL.js (dynamic URL management)
- src/components/AuthCallback.js (basic callback handling)

Note: Without a session and policies allowing anonymous reads, the initial connectivity check may log permission warnings; this is expected.
