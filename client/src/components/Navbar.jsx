import { Link } from 'react-router-dom'
import { Nav, NavTitle, NavLinks, StyledLink } from './Styles'

function Navbar() {
  return (
    <Nav>
      <NavTitle>Military IT Help Desk</NavTitle>

      <NavLinks>
        <StyledLink as={Link} to="/">Home</StyledLink>
        <StyledLink as={Link} to="/tickets">Tickets</StyledLink>
        <StyledLink as={Link} to="/create-ticket">Create Ticket</StyledLink>
      </NavLinks>
    </Nav>
  )
}

export default Navbar