import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import StudentProfile from "./components/StudentProfile";
import AboutCollege from "./components/AboutCollege";
import Performance from "./components/Performance";
import Timetable from "./components/Timetable";
import Notes from "./components/Notes";
import Results from "./components/Results";
import Attendance from "./components/Attendance";
import Notifications from "./components/Notifications";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";

// Math Teacher Components
import MathTeacherLayout from "./components/subject-teacher/MathTeacherLayout";
import MathTeacherTimetableChat from "./components/subject-teacher/MathTeacherTimetableChat";

import SubjectTeacherLayout from "./components/subject-teacher/SubjectTeacherLayout";
import ClassTeacherLayout from "./components/class-teacher/ClassTeacherLayout";
import AdminLayout from "./components/admin/AdminLayout";
import ContactUs from "./pages/ContactUs";
import StudentMessages from "./pages/StudentMessages";
import SubjectTeacherMessages from "./pages/SubjectTeacherMessages";
import ClassTeacherMessages from "./pages/ClassTeacherMessages";
import AdminMessages from "./pages/AdminMessages";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Home Page */}
          <Route path="/home" element={<Home />} />

          {/* Student Routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<StudentProfile />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="about" element={<AboutCollege />} />
            <Route path="performance" element={<Performance />} />
            <Route path="timetable" element={<Timetable />} />
            <Route path="notes" element={<Notes />} />
            <Route path="results" element={<Results />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="contact" element={<ContactUs />} />
            <Route path="messages" element={<StudentMessages />} />
          </Route>

          {/* Math Teacher Routes */}
          <Route path="/math-teacher" element={<MathTeacherLayout />}>
            <Route index element={<MathTeacherTimetableChat />} />
          </Route>

          {/* Subject Teacher Routes */}
          <Route path="/subject-teacher" element={<SubjectTeacherLayout />}>
            <Route index element={<SubjectTeacherMessages />} />
            <Route path="messages" element={<SubjectTeacherMessages />} />
          </Route>

          {/* Class Teacher Routes */}
          <Route path="/class-teacher" element={<ClassTeacherLayout />}>
            <Route index element={<ClassTeacherMessages />} />
            <Route path="messages" element={<ClassTeacherMessages />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminMessages />} />
            <Route path="messages" element={<AdminMessages />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
