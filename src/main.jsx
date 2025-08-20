import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Route, RouterProvider,createBrowserRouter, createRoutesFromElements} from 'react-router-dom'
import Layout from './Layout.jsx'
import {Home,About,Contact, User, Github, gitHubApiCallOptimised} from './components'

// method 1 :
// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout/>,
//     children :[
//       {
//         path:"",
//         element :<Home/>
//       },
//       {
//         path:"about",
//         element :<About/>
//       }
//     ]
//   },
// ]);

//method 2 :(BEST)
const router= createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>} >
      <Route path='' element={<Home/>} />
      <Route path='about' element={<About/>} />
      <Route path='contact' element={<Contact/>} />
      <Route path='users/:id' element={<User/>} />
      <Route path='github' element={<Github/>} loader={gitHubApiCallOptimised} />

    </Route>
  )
)


createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <RouterProvider router={router} />
  // </StrictMode>,

  //  so tehcinacly no use of app.jsx here but we can use that in place of Layout.jsx
)
