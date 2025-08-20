import {  Footer,Header} from "./components"
import {Outlet} from 'react-router-dom'

function Layout() {
  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
      
    </>
  )
}
// Outlet(from react-router-dom) beezh mein daal diya Header or  Footer ke that means hmaari webste pe Heavder(yaani navbar) or footer har jgh kind of static rhnegy chahey koi se bhi page pe jaaye toh whole webapp(app) ke
//Outlet ka ander ssare cheeze dynamic roop se badlega baaki jo likh diya wo constant rhega har page pe

export default Layout
