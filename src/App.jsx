import "./App.css";
import About from "./components/about/About";
import Education from "./components/education/Education";
import Footer from "./components/footer/Footer";
import Home from "./components/home/Home";
import Navbar from "./components/navbar/Navbar";
import Project from "./components/project/Project";
import Skill from "./components/skill/Skill";

function App() {
  return (
    <>
      <main className="overflow-x-hidden 
          min-h-screen
          bg-[url('../src/assets/bgLight.jpg')]
          dark:bg-[url('../src/assets/bgDark.jpg')]
          bg-cover
          bg-center
          bg-fixed">
        <Navbar />
        <Home />
        <About />
        <Education />
        <Skill/>
        <Project/>
        <Footer/>
      </main>
    </>
  );
}

export default App;
