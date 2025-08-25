import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeTemplate from "./pages/HomeTemplate";
import HomePage from "./pages/HomeTemplate/HomePage";
import AboutPage from "./pages/HomeTemplate/AboutPage";
import ListMoviePage from "./pages/HomeTemplate/ListMoviePage";
import AdminTemplate from "./pages/AdminTemplate";
import AddUserPage from "./pages/AdminTemplate/AddUserPage";
import Dashboard from "./pages/AdminTemplate/Dashboard";
import { generateRoutes } from "./routes";
function App() {

  return (
    <BrowserRouter>
      <Routes>
        {generateRoutes()}
        {/* HomeTemplate  localhost:5173 */}
        {/* <Route path="" element={<HomeTemplate/>}> 
          <Route path="" element={<HomePage/>}/>
          <Route path="about" element={<AboutPage/>}/>
          <Route path="list-movie" element={<ListMoviePage/>}/>          
        </Route> */}

        {/* AdminTemplate */}
        {/* <Route path="admin" element={<AdminTemplate/>}>
          <Route path="add-user" element={<AddUserPage/>}/>
          <Route path="dashboard" element={<Dashboard/>}/>
        </Route>  */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
