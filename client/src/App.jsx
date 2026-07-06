import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Tickets from './pages/Tickets'
import TicketDetails from './pages/TicketDetails'
import CreateTicket from './pages/CreateTicket'
import EditTicket from './pages/EditTicket'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/tickets/:id" element={<TicketDetails />} />
        <Route path="/create-ticket" element={<CreateTicket />} />
        <Route path="/tickets/:id/edit" element={<EditTicket />} />
      </Routes>
    </>
  )
}

export default App