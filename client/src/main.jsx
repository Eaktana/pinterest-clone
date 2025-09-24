import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./routes/layouts/MainLayout.jsx";
import HomePage from "./routes/homepage/homepage.jsx";
import CreatePage from "./routes/CreatePage/CreatePage.jsx";
import PostPage from "./routes/PostPage/Postpage.jsx";
import SearchPage from "./routes/SearchPage/SearchPage.jsx";
import ProfilePage from "./routes/ProfilePage/ProfilePage.jsx";
import AuthPage from "./routes/AuthPage/AuthPage.jsx";
import "./index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/pin/:id" element={<PostPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/:username" element={<ProfilePage />} />
          </Route>

          {/* Auth page (outside layout) */}
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
