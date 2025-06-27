import { Routes, Route } from "react-router-dom";
import DefaultLayout from "./components/DefaultLayout";
import Home from "./components/Home";
import NewHomeworkForm from "./components/NewHomeworkForm";

function App() {
  return (
    <Routes>
      <Route path="/" element={ <DefaultLayout /> } >
      <Route index element={<Home />} />
      <Route path="/new-homework" element={<NewHomeworkForm />} />
      </Route>
    </Routes>
  );
}
export default App;