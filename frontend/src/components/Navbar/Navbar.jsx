import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import NavItem from "../NavItem";
import SourceCodeLink from "../SourceCodeLink";
import DropdownMenu from "./DropdownMenu";
import getUser from "../../services/getUser";

function Navbar() {
  const { isAuth, headers } = useAuth();
  const [readingListCount, setReadingListCount] = useState(null);

  useEffect(() => {
    if (isAuth) {
      getUser({ headers }).then((data) => {
        if (data && typeof data.readingListCount === "number") {
          setReadingListCount(data.readingListCount);
        }
      });
    }
  }, [isAuth, headers]);

  return (
    <nav className="navbar navbar-light">
      <div className="container">
        <Link className="navbar-brand" to="/">
          conduit
        </Link>

        <SourceCodeLink left />

        <ul className="nav navbar-nav pull-xs-right">
          <NavItem text="Home" icon="ion-compose" url="/" />

          {isAuth && (
            <>
              <NavItem text="New Article" icon="ion-compose" url="/editor" />
              {readingListCount !== null && (
                <NavItem
                  text={`Reading list (${readingListCount})`}
                  icon="ion-bookmark"
                  url="/reading-list"
                />
              )}
              <DropdownMenu />
            </>
          )}

          {!isAuth && (
            <>
              <NavItem text="Login" icon="ion-log-in" url="/login" />
              <NavItem text="Sign up" url="/register" />
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
export default Navbar;
