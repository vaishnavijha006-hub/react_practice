import "./section1.css"
import { Search } from "lucide-react";
const Navbar = () => {
  return (

        <div className="navbar">
            
        <div className="logo">
           <h1>NEXORA</h1>
        </div>

<div className="aboutss">
<div className="Home">
            <h3>Home</h3>
        </div>

        <div className="furniture">
            <h3>Furniture</h3>

        </div>
        
        <div className="Collections">
            <h3>Collections</h3>
        </div>
                
        <div className="spaces">
            <h3>Spaces</h3>
        </div>

        <div className="About">
            <h3>About</h3>
        </div>

        <div className="search">
            <input type="text" placeholder="  Search anything..."/>
            <button className="btn">
              <Search /> Search
            </button>
</div>
        </div>
    </div>
    
  )
}

export default Navbar
