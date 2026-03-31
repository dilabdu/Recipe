import { PiTimerBold } from "react-icons/pi";
import { Link } from "react-router-dom";
import { FiTrash } from "react-icons/fi";
import { useFireStore } from "../hooks/useFireStore";
function RecipeItem({ recipe }) {
  const { deleteDocument } = useFireStore("recipies");
  const handleDelete = async (e) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to delete this recipe?")) {
      await deleteDocument(recipe.id);
    }
  };
  return (
    <Link
      to={`/recipe/${recipe.id}`}
      className="card bg-base-100 w-full shadow-sm hover:shadow-2xl group"
    >
      <figure className="relative">
        <img
          className="object-cover h-[200px] w-full group-hover:scale-105 transition duration-300"
          src={recipe.image}
          alt={recipe.title}
        />
        <button
          onClick={handleDelete}
          className="btn-outline btn-secondary btn btn-sm absolute top-2 right-2 "
        >
          <FiTrash className=" text-white " />
        </button>
      </figure>
      <div className="card-body ">
        <div className="flex items-center w-full">
          <h2 className="card-title line-clamp-1 w-full group-hover:underline">
            {recipe.name}
          </h2>
          <p className=" line-clamp-1 flex items-center shrink-0 opacity-65 badge">
            <PiTimerBold /> {recipe.prepTime}
          </p>
        </div>
        <p className="line-clamp-3 group-hover:opacity-90">
          {recipe.description}
        </p>
        <div className="opacity-80">
          Ingredients:
          <>
            <ol>
              {/* {recipe.ingredients.slice(0, 30).map((i) => {
                return <li key={i}>{i}</li>;
              })}
              <li>read more</li> */}
            </ol>
          </>
        </div>
      </div>
    </Link>
  );
}

export default RecipeItem;
