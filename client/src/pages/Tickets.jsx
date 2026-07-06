import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Page, Card } from '../components/Styles'

function Tickets() {
  const [tickets, setTickets] = useState([])

  useEffect(() => {
    fetch('http://localhost:8080/api/tickets')
      .then((response) => response.json())
      .then((data) => {
        console.log(data)
        setTickets(data)
      })
  }, [])

  return (
    <Page>
      <h1>All Tickets</h1>

      {tickets.map((ticket) => (
        <Card key={ticket.id}>
          <h3>{ticket.title}</h3>
          <p>Status: {ticket.status}</p>
          <p>Priority: {ticket.priority}</p>
          <Link to={`/tickets/${ticket.id}`}>View Ticket</Link>
        </Card>
      ))}
    </Page>
  )
}

export default Tickets