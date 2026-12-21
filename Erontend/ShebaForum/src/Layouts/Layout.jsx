import Footer from "../Components/Footer"
import Navber from "../Components/Navber"
import Home from "../Pages/Home"

const Layout = ()=>{
    return(
      <div>
        <Navber></Navber>
        <div>
            <Home></Home>
        </div>
        <Footer></Footer>
      </div>
    )
}
export default Layout