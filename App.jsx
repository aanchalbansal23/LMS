import Login from './pages/Login'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from './pages/Signup';
// import Header from './components/Header';
import Dashboard from './pages/student/Dashboard';
import Profile from './pages/student/Profile';
import MyLearning from './pages/student/MyLearning';
import CourseDetail from './pages/student/courseDetail';
import CheckoutPage from './pages/student/Checkout';
import Success from './pages/student/Success';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path='/' element = {<Dashboard/>} />
        <Route path='/profile' element = {<Profile/>} />
        <Route path='/My-learning' element = {<MyLearning/>} />
        <Route path='/course-details' element = {<CourseDetail/>} />
        <Route path='/checkout' element = {<CheckoutPage/>} />
        <Route path='/success' element = {<Success/>} />

        {/* your other routes */}
      </Routes>
    </BrowserRouter>
  )
}

export default App
