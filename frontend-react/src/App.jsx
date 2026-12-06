import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Blogposts from "./pages/Blogposts";
import BlogpostDetail from "./pages/BlogpostDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NewProject from "./pages/NewProject";
import NewBlogpost from "./pages/NewBlogpost";
import EditProject from "./pages/EditProject";
import EditBlogpost from "./pages/EditBlogpost";
import NotFound from "./pages/NotFound";

import {
  getCurrentUser,
  logout,
} from "./api/authApi";

function App() {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  async function loadUser() {
    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch {
      setUser(null);
    } finally {
      setLoadingUser(false);
    }
  }

  useEffect(() => {
  let cancelled = false;

  async function checkUser() {
    try {
      const currentUser = await getCurrentUser();

      if (!cancelled) {
        setUser(currentUser);
      }
    } catch {
      if (!cancelled) {
        setUser(null);
      }
    } finally {
      if (!cancelled) {
        setLoadingUser(false);
      }
    }
  }

  checkUser();

  return () => {
    cancelled = true;
  };
}, []);

  async function handleLogout() {
    await logout();
    setUser(null);
  }

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/projects">Projects</Link> |{" "}
        <Link to="/blogposts">Blogposts</Link> |{" "}

        {!user && (
          <>
            <Link to="/login">Login</Link> |{" "}
            <Link to="/register">Registreren</Link>
          </>
        )}

        {user && (
          <>
            <span>
              Ingelogd als {user.email}
              {" "}
              ({user.roles.join(", ")})
            </span>{" "}
            <button onClick={handleLogout}>
              Uitloggen
            </button>
          </>
        )}
      </nav>

      {loadingUser && <p>Gebruiker laden...</p>}

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/projects"
          element={<Projects user={user} />}
        />

        <Route path="/new-project" element={<NewProject />} />

        <Route
          path="/projects/:id"
          element={<ProjectDetail user={user} />}
        />

        <Route
          path="/blogposts"
          element={<Blogposts user={user} />}
        />

        <Route
          path="/blogposts/:id"
          element={<BlogpostDetail user={user} />}
        />

        <Route
          path="/login"
          element={<Login onLogin={loadUser} />}
        />

        <Route
          path="/register"
          element={<Register />}
        />
        <Route
  path="/edit-project/:id"
  element={<EditProject />}
/>
<Route
  path="/edit-blogpost/:id"
  element={<EditBlogpost />}
/>
<Route path="*" element={<NotFound />} />

        <Route
          path="/new-blogpost"
          element={<NewBlogpost />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;