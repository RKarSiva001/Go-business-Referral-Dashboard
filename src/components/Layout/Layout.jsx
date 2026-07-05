import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import './Layout.css'

const Layout = ({ children }) => {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main container-fluid-app">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout