import styled from 'styled-components'

export const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #2f3e46;
  padding: 20px;
`

export const NavTitle = styled.h2`
  color: white;
  margin: 0;
`

export const NavLinks = styled.div`
  display: flex;
  gap: 20px;
`

export const StyledLink = styled.a`
  color: white;
  text-decoration: none;
`

export const Page = styled.div`
  padding: 20px;
`

export const Card = styled.div`
  border: 1px solid #cccccc;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
`

export const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
`