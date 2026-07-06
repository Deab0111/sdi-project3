import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Page, Card } from '../components/Styles'

function EditTicket() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    fetch(`http://localhost:8080/api/tickets/${id}`)
      .then(res => res.json())
      .then(data => {
        setTitle(data.title)
        setDescription(data.description)
        setStatus(data.status)
        setPriority(data.priority)
        setCategory(data.category)
      })
  }, [id])

  function handleSubmit(event) {
    event.preventDefault()

    fetch(`http://localhost:8080/api/tickets/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title,
        description,
        status,
        priority,
        category
      })
    })
      .then(() => {
        navigate(`/tickets/${id}`)
      })
  }

  return (
    <Page>
      <Card>

        <h1>Edit Ticket</h1>

        <form onSubmit={handleSubmit}>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <br /><br />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <br /><br />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Open</option>
            <option>Closed</option>
          </select>

          <br /><br />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <br /><br />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Hardware</option>
            <option>Software</option>
            <option>Network</option>
          </select>

          <br /><br />

          <button type="submit">
            Save Changes
          </button>

        </form>

      </Card>
    </Page>
  )
}

export default EditTicket