import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="nav-logo">meenakshim7</span>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}
