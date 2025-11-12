import React from "react";
import logo from '../../../assets/logo.png';

interface NavbarProps {}

const Navbar: React.FC<NavbarProps> = () => {
  const styles = {
    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      position: 'absolute' as const,
      zIndex: 90,
      width: '100%',
      boxSizing: 'border-box' as const,
    },
    logo: {
      height: '110px',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      position: 'relative' as const,
      zIndex: 95,
    },
    logoImg: {
      height: '100%',
      width: 'auto' as const,
    },
    logoText: {
      fontSize: '2rem',
      fontWeight: 'bold' as const,
      color: 'black',
    },
    beauty: {
      color: '#fc727a',
    },
    navLinks: {
      display: 'flex',
      listStyle: 'none' as const,
      margin: 0,
      marginLeft: 'auto',
      padding: 0,
      gap: '2rem',
    },
    link: {
      textDecoration: 'none' as const,
      color: 'white',
      fontSize: '20px',
      fontWeight: 500 as const,
      transition: 'color 0.3s ease',
    },
    linkHover: {
      color: '#fc727a',
    },
    navRight: {
      display: 'flex',
      gap: '0.5rem',
      marginLeft: '2rem',
    },
    registarBtn: {
      backgroundColor: 'transparent',
      color: '#fc727a',
      padding: '0.5rem 2rem',
      borderRadius: '8px',
      fontWeight: 600 as const,
      border: '2px solid #fc727a',
    },
    loginBtn: {
      backgroundColor: '#fc727a',
      color: '#000',
      padding: '0.5rem 2rem',
      borderRadius: '8px',
      fontWeight: 600 as const,
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>
        <img src={logo} alt="Logo" style={styles.logoImg} />
        <span style={styles.logoText}>
          Estetica <span style={styles.beauty}>Beuty</span>
        </span>
      </div>
      <ul style={styles.navLinks}>
        <li>
          <a href="#inicio" style={styles.link}>
            Inicio
          </a>
        </li>
        <li>
          <a href="#sobre" style={styles.link}>
            Sobre
          </a>
        </li>
        <li>
          <a href="#servicos" style={styles.link}>
            Serviços
          </a>
        </li>
        <li>
          <a href="#contacto" style={styles.link}>
            Contato
          </a>
        </li>
        <li style={styles.navRight}>
          <a href="#contacto" style={{ ...styles.link, ...styles.registarBtn }}>
            Registar
          </a>
          <a href="#contacto" style={{ ...styles.link, ...styles.loginBtn }}>
            Login
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
