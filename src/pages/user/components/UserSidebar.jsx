export default function UserSidebar({ active, onSelect }) {
  const items = [
    { key: "perfil", label: "Datos del Perfil" },
    { key: "password", label: "Cambiar Contraseña" },
    { key: "delete", label: "Eliminar Cuenta" },
  ];

  return (
    <div className="user-sidebar">
      <h2 className="user-sidebar__title">Mi Cuenta</h2>
      <ul className="user-sidebar__menu">
        {items.map((item) => (
          <li
            key={item.key}
            className={`user-sidebar__item ${active === item.key ? "user-sidebar__item--active" : ""}`}
            onClick={() => onSelect(item.key)}>
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
