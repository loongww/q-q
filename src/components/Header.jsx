import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styled from 'styled-components'

const HeaderContainer = styled.header`
  background-color: rgba(0, 0, 0, 0.9);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all 0.3s ease;
`

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 80px;
`

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: bold;
  color: #d4af37;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  
  span {
    color: #fff;
  }
`

const NavLinks = styled.div`
  display: flex;
  gap: 30px;
  
  @media (max-width: 768px) {
    position: fixed;
    top: 80px;
    left: 0;
    right: 0;
    background-color: rgba(0, 0, 0, 0.95);
    flex-direction: column;
    align-items: center;
    padding: 20px 0;
    gap: 20px;
    transform: ${props => props.open ? 'translateY(0)' : 'translateY(-100%)'};
    opacity: ${props => props.open ? '1' : '0'};
    visibility: ${props => props.open ? 'visible' : 'hidden'};
    transition: all 0.3s ease;
  }
`

const NavLink = styled(Link)`
  color: #fff;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.3s ease;
  
  &:hover,
  &.active {
    color: #d4af37;
  }
`

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  
  @media (max-width: 768px) {
    display: block;
  }
`

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <HeaderContainer>
      <Nav>
        <Logo to="/">
  <img src='../../image/600.png' width="70px" background-color="grab(0,0,0)"></img>
  蓝水文旅先锋队-水陆庵<span>文化遗产 </span>
        </Logo>
        <NavLinks open={mobileMenuOpen}>
          <NavLink to="/" className={location.pathname === '/' ? 'active' : ''}>
            首页
          </NavLink>
          <NavLink to="/collection" className={location.pathname === '/collection' ? 'active' : ''}>
            壁塑欣赏
          </NavLink>
          <NavLink to="/cave3d" className={location.pathname === '/cave3d' ? 'active' : ''}>
            3D虚拟全景
          </NavLink>
          <NavLink to="/culture" className={location.pathname === '/culture' ? 'active' : ''}>
            文化研究
          </NavLink>
          <NavLink to="/about" className={location.pathname === '/about' ? 'active' : ''}>
            关于我们
          </NavLink>
        </NavLinks>
        <MobileMenuButton onClick={toggleMobileMenu}>
          {mobileMenuOpen ? '×' : '☰'}
        </MobileMenuButton>
      </Nav>
    </HeaderContainer>
  )
}

export default Header