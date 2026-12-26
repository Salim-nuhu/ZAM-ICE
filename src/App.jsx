import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import Community from './pages/Community.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

// ---------------------------------------------------------------------------
// APP - the route table.
//
// Every page is a child of <Layout>, so the header and footer wrap all of them
// and the header's <Outlet /> decides what fills the middle.
//
// `index` means "the page at the parent path", i.e. "/" . The final `path="*"`
// catches anything unrecognised and shows the 404 page. Note that the 404 route
// lives *inside* Layout - that is deliberate, because a lost visitor still
// needs the navigation and the phone number.
// ---------------------------------------------------------------------------

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="community" element={<Community />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
