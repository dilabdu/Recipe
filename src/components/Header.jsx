import { Link } from "react-router-dom";
import MenuLink from "./MenuLink";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { useLogout } from "../hooks/useLogout";
import { useGlobalContext } from "../hooks/useGlobalContext";
function Header() {
  const { user } = useGlobalContext();
  const { isPending, _logout } = useLogout();
  return (
    <header className="bg-base-300">
      <div className="navbar align-content">
        <div className="navbar-start">
          <Link className="btn btn-primary" to="/">
            Logo
          </Link>
        </div>
        <div className="navbar-center">
          <ul className="menu menu-horizontal">
            <MenuLink />
          </ul>
        </div>
        <div className="navbar-end gap-5">
          <p className="shrink-0">Hello, {user.displayName}</p>
          <Link to="/profile">
            <div className="avatar">
              <div className="ring-primary ring-offset-base-100 w-10 rounded-full ring-2 ring-offset-2">
                <img src={user.photoURL} alt={`${user.displayName}'s avatar`} />
              </div>
            </div>
          </Link>
          <Link to="/create" className="btn btn-primary">
            Create
          </Link>
          {!isPending && (
            <button onClick={_logout} className="btn btn-outline btn-secondary">
              <RiLogoutCircleRLine className="text-3xl" />
            </button>
          )}
          {isPending && (
            <button
              disabled
              onClick={_logout}
              className="btn btn-outline btn-secondary"
            >
              <RiLogoutCircleRLine className="text-3xl" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
