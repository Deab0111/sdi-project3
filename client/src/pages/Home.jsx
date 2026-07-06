import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Page, Card, DashboardGrid } from '../components/Styles'

function Home() {
  const [tickets, setTickets] = useState([])

  useEffect(() => {
    fetch('http://localhost:8080/api/tickets')
      .then((response) => response.json())
      .then((data) => {
        setTickets(data)
      })
  }, [])

  const openTickets = tickets.filter((ticket) => ticket.status === 'Open')
  const closedTickets = tickets.filter((ticket) => ticket.status === 'Closed')
  const highPriorityTickets = tickets.filter((ticket) => ticket.priority === 'High')

  return (
    <Page>
      <h1>Military IT Help Desk</h1>
      <p>Track and manage technical support tickets for military units.</p>

      <DashboardGrid>
        <Card>
          <h2>Total Tickets</h2>
          <h3>{tickets.length}</h3>
        </Card>

        <Card>
          <h2>Open Tickets</h2>
          <h3>{openTickets.length}</h3>
        </Card>

        <Card>
          <h2>Closed Tickets</h2>
          <h3>{closedTickets.length}</h3>
        </Card>

        <Card>
          <h2>High Priority</h2>
          <h3>{highPriorityTickets.length}</h3>
        </Card>
      </DashboardGrid>

      <Card>
        <h2>Quick Actions</h2>

        <Link to="/tickets">
          View All Tickets
        </Link>

        <br />
        <br />

        <Link to="/create-ticket">
          Create New Ticket
        </Link>
      </Card>
    </Page>
  )
}

export default Home