import {Link,NavLink} from 'react-router-dom'

// react-router-dom is an external third party library not react core part
// NavLink gives extra features compared to Link (both are almost same)
// we use <Link to='#'> </Link> instead of <a href='#'> </a> tag because a tag makes the page reload/refresh(poora painting/dom banta hai page ka phirsye) that's what it against the feature of react of no page reload

function Header(){
    return (
        <>
       <nav className="navbar bg-dark border-bottom border-body navbar-expand-lg" data-bs-theme="dark">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">My Company</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <NavLink className={({isActive})=>`nav-link ${isActive ? 'text-warning' : 'text-light '}`} aria-current="page" to="/">Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({isActive})=>`nav-link ${isActive ? 'text-warning' : 'text-light '}`} aria-current="page" to="/about">About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({isActive})=>`nav-link ${isActive ? 'text-warning' : 'text-light '}`} aria-current="page" to="/contact">Contact</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({isActive})=>`nav-link ${isActive ? 'text-warning' : 'text-light '}`} aria-current="page" to="/github">Github</NavLink>
        </li>
       
      </ul>
    </div>
  </div>
</nav>
        </>
    )
}
//2.Bootstrap styles-> Bootstrap has a CSS className for active that highlights it
// 2. React Router NavLink → By default, NavLink automatically applies an active class to the link when the current URL matches its to prop.
//So when you visit / (your home route), React Router’s <NavLink to="/"> sees that the current path is /, so it adds active to that element.

//<NavLink className={({isActive})=>`nav-link ${isActive ? 'text-warning' : 'text-light '}`} aria-current="page" to="/">Home</NavLink>
//here above NavLink gives us a feature of isActive feature of which particluar route(to='?') is curenly active so we write className as in callback for dynamic(bootstap does this automatically but just for fun)
export default Header