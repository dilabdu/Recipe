import { useParams } from "react-router-dom";
import { useDocument } from "../hooks/usedocument";
import NoComments from "../components/NoComments";
import Comments from "../components/Comments";
import AddComment from "../components/AddComment";

function Recipe() {
  const { id } = useParams();
  const { data: recipe } = useDocument("recipies", id);

  return (
    <div className="align-content py-10">
      {recipe && (
        <div className="flex justify-center">
          <div className="">
            <div className="mb-5">
              <h1 className="text-3xl">{recipe.title}</h1>
              <p>Cooking Time: {recipe.prepTime}</p>
            </div>
            <figure className="mb-5">
              <img
                className="w-xl rounded-2xl"
                src={recipe.image}
                alt={recipe.title}
              />
            </figure>
            <p className="text-xl italic mb-5 w-xl">{recipe.description}</p>
            <div>
              <h2 className="text-xl">
                Ingredients:({recipe.ingredients?.length || 0})
              </h2>
              <ol>
                {recipe.ingredients?.map((i, index) => (
                  <li key={i}>
                    {index + 1}, {i}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
      <NoComments recipe={recipe} />
      <Comments recipe={recipe} />
      <AddComment recipe={recipe} />
    </div>
  );
}

export default Recipe;
