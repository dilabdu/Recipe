import { Link, useLocation } from "react-router-dom";
import { FaHome } from "react-icons/fa";

function BreadCrumbs() {
  const location = useLocation();

  const pathnames = location.pathname.split("/").filter(Boolean);

  return (
    <div className="breadcrumbs h-10">
      <div className="align-content flex items-center">
        <Link to={"/"} className="inline-block">
          <FaHome />
        </Link>
        {pathnames.map((crumb, index) => {
          const routTO = "/" + pathnames.slice(0, index + 1).join("/");
          // console.log(routTO);
          return (
            <span key={crumb}>
              {" / "}
              <Link to={routTO}>{crumb}</Link>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default BreadCrumbs;
