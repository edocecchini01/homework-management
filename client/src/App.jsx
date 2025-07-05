import { Routes, Route } from "react-router-dom";
import DefaultLayout from "./components/DefaultLayout";
import Home from "./components/Home";
import NewHomeworkForm from "./components/NewHomeworkForm";
import HomeworkList from "./components/HomeworkList";
import HomeworkDetail from "./components/HomeworkDetail";
import StudentList from "./components/StudentList";
import { NotFound } from "./components/Utils";
import RequireRole from "./components/RequireRole";
import { LoginForm } from "./components/AuthComponents";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="d-flex justify-content-center mt-5">
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>;
  }

  if (!user) {
    return <LoginForm />;
  }

  return (
    <Routes>
      <Route path="/" element={<DefaultLayout />}>
        <Route index element={<Home />} />
        <Route 
          path="/new-homework" 
          element={
          <RequireRole role="teacher">
            <NewHomeworkForm />
          </RequireRole>
          }
        />
        <Route path="/homeworks" element={<HomeworkList />} />
        <Route path="/homeworks/:id" element={<HomeworkDetail />} />
        <Route 
          path="/students" 
          element={
          <RequireRole role="teacher">
            <StudentList />
          </RequireRole>
          } 
        />
        <Route path="*" element={ <NotFound /> } />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;