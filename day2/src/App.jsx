import Footer from "./components/Footer";
import Header from "./components/Header";

export default function  App(){
  return(
    <>
      <h1>Hello world</h1>
      <Header name="Kousik" age={18} address="Ap"/>
      <Header name="Raju" age={25} address="Up"/>
      <Footer/>
    </>
  )
}