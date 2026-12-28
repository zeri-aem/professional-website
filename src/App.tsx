import "./App.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./components/pages/home/Home";
import Contact from "./components/pages/contact/Contact";
import { Toaster } from "sonner";
import About from "./components/pages/about/About";
import Projects from "./components/pages/projects/Projects";
import ProjectDetails from "./components/pages/projects/ProjectDetails";
import Experience from "./components/pages/experience/Experience";
import ExperienceDetails from "./components/pages/experience/ExperienceDetails";

// BrowserRouter + Routes + Route Combo
// RouterProvider + createBrowserRouter
// BrowserRouter + Routes + Route + Outlet

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <RootLayout />,
      children: [
        { path: "/", index: true, element: <Home /> }, // Change to real element in the future
        { path: "/about", element: <About /> },
        { path: "/projects", element: <Projects /> },
        { path: "/projects/:id", element: <ProjectDetails /> },
        { path: "/experience", element: <Experience /> },
        { path: "/experience/:id", element: <ExperienceDetails /> },
        { path: "/contact", element: <Contact /> },
      ],
    },
  ],
  { basename: "/professional-website" },
);

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
