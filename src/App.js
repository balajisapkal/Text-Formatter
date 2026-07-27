import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
let name = "Balaji Sapkal";
function App() {
  
  return (
     <>
     <Navbar title = "TextUtils" about="About textUtils" />
     <div className="container my-3">
     <TextForm heading = "Enter the Text to Analyze below"/>

     </div>
     </>

  );
}

export default App;
