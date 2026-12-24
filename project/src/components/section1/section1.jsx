import Navbar from "./navbar";
import Center from "./center";
import Rightside from "./rightside"
import "./section1.css"

const Section1 = () => {
  return (
    <section className="hero">
      <Navbar />
      <Center />
      <Rightside />
    </section>
  );
};

export default Section1;