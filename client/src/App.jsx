import { Routes, Route } from "react-router-dom";
import DefaultLayout from "./components/DefaultLayout";
import Home from "./components/Home";
import NewHomeworkForm from "./components/NewHomeworkForm";
import HomeworkList from "./components/HomeworkList";
import HomeworkDetail from "./components/HomeworkDetail";
import StudentList from "./components/StudentList";

function App() {
  return (
    <Routes>
      <Route path="/" element={ <DefaultLayout /> } >
      <Route index element={<Home />} />
      <Route path="/new-homework" element={<NewHomeworkForm />} />
      <Route path="/homeworks" element={<HomeworkList />} />
      <Route path="/homeworks/:id" element={<HomeworkDetail />} />
      <Route path="/students" element={<StudentList />} />
      </Route>
    </Routes>
  );
}
export default App;