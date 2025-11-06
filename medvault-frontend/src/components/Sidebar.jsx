import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

function Sidebar({ menuItems }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="dashboard-sidebar">
      <nav>
        <ul>
          {menuItems.map((item, index) => (
            <li
              key={index}
              className={location.pathname === item.path ? 'active' : ''}
              onClick={() => navigate(item.path)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;