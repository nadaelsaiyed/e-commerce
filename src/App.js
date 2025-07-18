import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./components/login/login";
import MainRoutes from "./mainRoutes";
function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/*" element={<MainRoutes />}></Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
