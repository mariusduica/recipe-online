# 🍳 Online Recipe Platform

A full-stack recipe sharing platform built with React, TypeScript, and Supabase. Discover recipes, share your culinary creations, rate and review dishes, and manage your shopping lists.

![Recipe Platform](https://via.placeholder.com/800x400/ff6b6b/ffffff?text=Recipe+Platform)

## ✨ Features

### 🔐 Authentication & User Management
- User registration and login with email/password
- Secure authentication via Supabase Auth
- Protected routes for authenticated users
- User profile management

### 📖 Recipe Management
- **Browse Recipes**: Discover recipes from various cuisines and categories
- **Create Recipes**: Share your own recipes with the community
- **Edit & Delete**: Manage your own recipe contributions
- **Rich Recipe Details**: Include ingredients, instructions, prep/cook times, servings, and images

### 🔍 Search & Filter
- Search recipes by title or ingredients
- Filter by cuisine type (Italian, Mexican, Asian, etc.)
- Filter by difficulty level (Easy, Medium, Hard)
- Filter by cooking time
- Combine multiple filters for precise results

### ⭐ Community Features
- **Favorites**: Save recipes you love for quick access
- **Reviews & Ratings**: Rate recipes on a 5-star scale
- **Comments**: Share your feedback and cooking tips
- **Average Ratings**: See community ratings at a glance

### 🛒 Shopping List
- Add all recipe ingredients to your shopping list with one click
- Check off items as you shop
- Manage and organize ingredients by recipe
- Persistent shopping list across sessions

### 🎨 User Experience
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Toast Notifications**: User-friendly feedback for all actions
- **Loading States**: Smooth loading indicators
- **Empty States**: Helpful messages and CTAs
- **Image Upload**: Upload recipe photos with preview

## 🚀 Tech Stack

### Frontend
- **React 18+**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Lightning-fast build tool and dev server
- **Tailwind CSS v4**: Utility-first CSS framework
- **React Router v6**: Client-side routing

### Backend
- **Supabase**: Backend-as-a-Service
  - PostgreSQL database
  - Authentication
  - Storage for images
  - Row Level Security (RLS)

### Deployment
- **Vercel**: Frontend hosting (recommended)
- **Supabase Cloud**: Database and backend services

## 📦 Installation

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm or yarn
- Supabase account (free tier available)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd recipe-online
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a free account at [supabase.com](https://supabase.com)
   - Create a new project
   - Run the database migrations (see `Database Schema` section)
   - Copy your project URL and anon key

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🗄️ Database Schema

Run these SQL commands in your Supabase SQL Editor:

### Tables

```sql
-- Recipes table
CREATE TABLE recipes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  cuisine TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  prep_time INTEGER NOT NULL,
  cook_time INTEGER NOT NULL,
  servings INTEGER NOT NULL,
  ingredients JSONB NOT NULL,
  instructions JSONB NOT NULL,
  author_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Reviews table
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(recipe_id, user_id)
);

-- Favorites table
CREATE TABLE favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, recipe_id)
);

-- Shopping list table
CREATE TABLE shopping_list (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
  recipe_name TEXT,
  ingredient TEXT NOT NULL,
  quantity TEXT DEFAULT '',
  checked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  username TEXT,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### Row Level Security (RLS) Policies

```sql
-- Enable RLS
ALTER TABLE recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_list ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Recipes policies
CREATE POLICY "Anyone can view recipes" ON recipes FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can create recipes" ON recipes FOR INSERT TO authenticated WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Users can update own recipes" ON recipes FOR UPDATE TO authenticated USING (auth.uid() = author_id);
CREATE POLICY "Users can delete own recipes" ON recipes FOR DELETE TO authenticated USING (auth.uid() = author_id);

-- Reviews policies
CREATE POLICY "Anyone can view reviews" ON reviews FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can create reviews" ON reviews FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own reviews" ON reviews FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own reviews" ON reviews FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Favorites policies
CREATE POLICY "Users can view own favorites" ON favorites FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can create favorites" ON favorites FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own favorites" ON favorites FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Shopping list policies
CREATE POLICY "Users can view own shopping list" ON shopping_list FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can create shopping list items" ON shopping_list FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own shopping list" ON shopping_list FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own shopping list items" ON shopping_list FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Profiles policies
CREATE POLICY "Anyone can view profiles" ON profiles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE TO authenticated USING (auth.uid() = id);
```

### Storage Bucket

Create a storage bucket for recipe images:
1. Go to Storage in Supabase dashboard
2. Create a new bucket named `recipe-images`
3. Make it public
4. Set policies to allow authenticated users to upload

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components (Button, Card, Modal, etc.)
│   ├── recipe/          # Recipe-specific components
│   ├── review/          # Review components
│   └── auth/            # Authentication components
├── pages/               # Page components (Home, Recipes, RecipeDetail, etc.)
├── context/             # React Context providers (Auth, Toast)
├── services/            # API services (Supabase interactions)
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
└── App.tsx              # Main app component with routing
```

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project" and import your repository
4. Configure:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Click "Deploy"

Your app will be live in minutes!

## 🔒 Security

- All database access is secured with Row Level Security (RLS)
- Authentication handled by Supabase Auth
- API keys are environment variables (never committed)
- Users can only modify their own content
- XSS protection through React's built-in escaping

## 🌟 Features Roadmap

Future enhancements planned:
- [ ] Recipe collections/cookbooks
- [ ] Meal planning calendar
- [ ] Nutritional information
- [ ] Recipe import from URLs
- [ ] Social features (follow users)
- [ ] Print-friendly recipe view
- [ ] Dark mode
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [React](https://react.dev)
- Powered by [Supabase](https://supabase.com)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Deployed on [Vercel](https://vercel.com)

## 📞 Support

If you have any questions or run into issues, please open an issue on GitHub.

---

**Made with ❤️ by [Your Name]**
