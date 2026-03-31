import RecipeItem from "./RecipeItem";
function RecipeList({ recipies }) {
  return (
    <div className="align-content py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {recipies.map((r) => {
        return <RecipeItem recipe={r} key={r.id} />;
      })}
    </div>
  );
}

export default RecipeList;
