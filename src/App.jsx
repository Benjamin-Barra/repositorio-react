import Principal from "./components/Principal";
import Conocimientos from "./components/Conocimientos";
import Trabajos from "./components/Trabajos";
import Footer from "./components/Footer";


function App() {
  return (
    <div className="mainContainer">
      <Principal />
      <Conocimientos />
      <Trabajos />
      <Footer />
    </div>
  );
}

export default App;