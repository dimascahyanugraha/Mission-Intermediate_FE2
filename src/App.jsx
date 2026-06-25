import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import LoginPage from "./components/LoginPage";
import Signup from "./components/Signup";
import AllProducts from "./components/AllProducts";
import CourseDetail from "./components/CourseDetail";
import MethodPayment from "./components/MethodPayment";
import Payment from "./components/Payment";
import ChangeMethod from "./components/ChangeMethod";
import Paid from "./components/Paid";
import Order from "./components/Order";
import Class from "./components/Class";
import Profile from "./components/Profile";
import Video from "./components/Video";
import QuizPage from "./components/QuizPage";
import ResultPage from "./components/ResultPage";
import CertificatePage from "./components/CertificatePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} /> {/* ← start disini */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/allproducts" element={<AllProducts />} />
        <Route path="/coursedetail" element={<CourseDetail />} />
        <Route path="/methodpayment" element={<MethodPayment />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/changemethod" element={<ChangeMethod />} />
        <Route path="/paid" element={<Paid />} />
        <Route path="/order" element={<Order />} />
        <Route path="/class" element={<Class />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/video" element={<Video />} />
        <Route path="/course/:id/quiz/:lessonId" element={<QuizPage />} />
        <Route path="/course/:id/quiz-result" element={<ResultPage />} />
        <Route path="/course/:id/sertifikat" element={<CertificatePage />} />
      </Routes>
    </BrowserRouter>
  );
}
