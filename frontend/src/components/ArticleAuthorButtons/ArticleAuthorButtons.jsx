import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import deleteArticle from "../../services/deleteArticle";
import toggleSave from "../../services/toggleSave";

function ArticleAuthorButtons({
  body,
  description,
  saved,
  slug,
  tagList,
  title,
}) {
  const { headers, isAuth } = useAuth();
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(saved);

  const handleClick = () => {
    if (!isAuth) return alert("You need to login first");

    const confirmation = window.confirm("Want to delete the article?");
    if (!confirmation) return;

    deleteArticle({ headers, slug })
      .then(() => navigate("/"))
      .catch(console.error);
  };

  const handleSave = () => {
    if (!isAuth) return alert("You need to login first");

    toggleSave({ headers, slug })
      .then(({ saved }) => setIsSaved(saved))
      .catch(console.error);
  };

  return (
    <>
      <button
        className="btn btn-sm"
        style={{ color: "#d00" }}
        onClick={handleClick}
      >
        <i className="ion-trash-a"></i> Delete Article
      </button>{" "}
      <button className="btn btn-sm" style={{ color: "#777" }}>
        <Link
          className="nav-link"
          state={{ body, description, tagList, title }}
          to={`/editor/${slug}`}
        >
          <i className="ion-edit"></i> Edit Article
        </Link>
      </button>{" "}
      <button
        className="btn btn-sm"
        style={{ color: "#777" }}
        onClick={handleSave}
      >
        <i className="ion-bookmark"></i> {isSaved ? "Saved" : "Save for later"}
      </button>{" "}
    </>
  );
}

export default ArticleAuthorButtons;
