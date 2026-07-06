import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Page, Card } from '../components/Styles'

function CreateTicket() {
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('Low')
  const [category, setCategory] = useState('Hardware')

  function handleSubmit(event) {
    event.preventDefault()

    fetch('http://localhost:8080/api/tickets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: title,
        description: description,
        status: 'Open',
        priority: priority,
        category: category,
        user_id: 1,
        unit_id: 1
      })
    })
      .then((response) => response.json())
      .then(() => {
        navigate('/tickets')
      })
  }

  return (
    <Page>
      <Card>
        <h1>Create Ticket</h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label>Title</label>
            <br />
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <br />

          <div>
            <label>Description</label>
            <br />
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <br />

          <div>
            <label>Priority</label>
            <br />
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <br />

          <div>
            <label>Category</label>
            <br />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>Hardware</option>
              <option>Software</option>
              <option>Network</option>
            </select>
          </div>

          <br />

          <button type="submit">Submit Ticket</button>
        </form>
      </Card>
    </Page>
  )
}

export default CreateTicket