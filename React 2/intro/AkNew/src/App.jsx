import Navbar from "./components/navbar"
import Footer from "./components/Footer"
import Card from "./components/Card"
import "./components/index.css"
function App() {
  return (
    <>
      <Navbar/>
      <div className="Cardscontainer">
        <Card title="Card 1" description="Desc 1"/>
        <Card title="Card 2" description="Desc 2"/>
        <Card title="Card 3" description="Desc 3"/>
        <Card title="Card 4" description="Desc 4"/>
        <Card title="Card 5" description="Desc 5"/>
        <Card title="Card 6" description="Desc 6"/>
      </div>
      <Footer/>
    </>
  )
}

export default App
