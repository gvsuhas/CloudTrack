import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />

      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />

          <Route
            path="/resources"
            element={
              <h1 className="text-3xl font-bold">
                Resources
              </h1>
            }
          />

          <Route
            path="/analytics"
            element={
              <h1 className="text-3xl font-bold">
                Analytics
              </h1>
            }
          />

          <Route
            path="/profile"
            element={
              <h1 className="text-3xl font-bold">
                Profile
              </h1>
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;