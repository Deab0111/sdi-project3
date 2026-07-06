import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Page, Card } from '../components/Styles'

function TicketDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [ticket, setTicket] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:8080/api/tickets/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setTicket(data)
      })
  }, [id])

  function deleteTicket() {
    fetch(`http://localhost:8080/api/tickets/${id}`, {
      method: 'DELETE'
    })
      .then(() => {
        navigate('/tickets')
      })
  }

  if (!ticket) {
    return (
      <Page>
        <h1>Loading...</h1>
      </Page>
    )
  }

return (
  <Page>
    <Card>
      <h1>{ticket.title}</h1>

      <p>
        <strong>Description:</strong> {ticket.description}
      </p>

      <p>
        <strong>Status:</strong> {ticket.status}
      </p>

      <p>
        <strong>Priority:</strong> {ticket.priority}
      </p>

      <p>
        <strong>Category:</strong> {ticket.category}
      </p>

      <button onClick={() => navigate(`/tickets/${id}/edit`)}>
        Edit Ticket
      </button>

<br />
<br />

      <button onClick={deleteTicket}>
        Delete Ticket
      </button>
    </Card>
  </Page>
  )
}

export default TicketDetails