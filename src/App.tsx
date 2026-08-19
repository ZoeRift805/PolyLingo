import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import Courses from "@/pages/Courses";
import CourseDetail from "@/pages/CourseDetail";
import Vocabulary from "@/pages/Vocabulary";
import Grammar from "@/pages/Grammar";
import Speaking from "@/pages/Speaking";
import Listening from "@/pages/Listening";
import Progress from "@/pages/Progress";
import Community from "@/pages/Community";
import Achievements from "@/pages/Achievements";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import NotFound from "@/pages/NotFound";
import ProtectedRoute from "@/components/layout/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:courseId" element={<CourseDetail />} />
        <Route
          path="/vocabulary"
          element={<ProtectedRoute><Vocabulary /></ProtectedRoute>}
        />
        <Route
          path="/grammar"
          element={<ProtectedRoute><Grammar /></ProtectedRoute>}
        />
        <Route
          path="/speaking"
          element={<ProtectedRoute><Speaking /></ProtectedRoute>}
        />
        <Route
          path="/listening"
          element={<ProtectedRoute><Listening /></ProtectedRoute>}
        />
        <Route
          path="/progress"
          element={<ProtectedRoute><Progress /></ProtectedRoute>}
        />
        <Route
          path="/community"
          element={<ProtectedRoute><Community /></ProtectedRoute>}
        />
        <Route
          path="/achievements"
          element={<ProtectedRoute><Achievements /></ProtectedRoute>}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
