import React from 'react';
import { Link } from 'react-router-dom';

interface SidebarItem {
  key: string;
  path: string;
  label: string;
  icon: string;
}

interface SidebarProps {
  active: string;
}

const items: SidebarItem[] = [
  { key: 'usuarios', path: '/usuarios', label: 'Usuarios y Clientes', icon: '👥' },
  { key: 'productos', path: '/productos', label: 'Piezas y Servicios', icon: '⚙️' },
  { key: 'login', path: '/login', label: 'Inicio de Sesión', icon: '🔐' },
  { key: 'registro', path: '/registro', label: 'Registro de Usuario', icon: '📝' },
  { key: 'ventas', path: '/ventas', label: 'Ventas y Facturación', icon: '💰' },
];

const Sidebar: React.FC<SidebarProps> = ({ active }) => {
  const itemStyle = (isActive: boolean) => ({
    padding: '12px 15px',
    marginBottom: '8px',
    background: isActive ? 'var(--autometrica-primary)' : 'transparent',
    color: isActive ? 'white' : 'var(--autometrica-dark)',
    borderRadius: '4px',
    fontWeight: isActive ? 'bold' : 'normal',
    cursor: 'pointer',
    display: 'block',
    textDecoration: 'none'
  });

  return (
    <aside style={{ width: '220px', background: '#e0e0e0', padding: '20px' }}>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item) => (
          <li key={item.key} style={{ padding: 0, marginBottom: '8px' }}>
            <Link to={item.path} style={itemStyle(active === item.key)}>
              {item.icon} {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
