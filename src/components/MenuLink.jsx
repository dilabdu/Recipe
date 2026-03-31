import { NavLink } from "react-router-dom";
const links = [
  {
    id: 1,
    text: "Home",
    path: "/",
  },
  {
    id: 2,
    text: "About",
    path: "/about",
  },
  {
    id: 3,
    text: "Contact",
    path: "/contact",
  },
];

function MenuLink() {
  return (
    <>
      {links.map((link) => {
        return (
          <li key={link.id}>
            <NavLink to={link.path}>{link.text}</NavLink>
          </li>
        );
      })}
    </>
  );
}

export default MenuLink;
