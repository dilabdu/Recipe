import { Link } from "react-router-dom";
import RecipeList from "../components/RecipeList";
import { useCollection } from "../hooks/useCollection";
import { useState } from "react";

function Home() {
  const [filterOption, setFilterOption] = useState("asc");
  const [ownerFilter, setOwnerFilter] = useState(false);

  const { data: recipies } = useCollection(
    "recipies",
    filterOption,
    ownerFilter,
  );

  return (
    <section>
      <div className="align-content">
        <h1 className="text-3xl text-center mb-5-mt-5">All Recipies</h1>
        <div className="flex justify-end mb-5 gap-5">
          <select
            onChange={(e) => setFilterOption(e.target.value)}
            className="select select-bordered w-full max-w-xs"
          >
            <option value="desc">Newest</option>
            <option value="asc">Oldest</option>
          </select>
          <select
            onChange={(e) =>
              setOwnerFilter(e.target.value == "0" ? false : true)
            }
            className="select select-bordered w-full max-w-xs"
          >
            <option value={0}>All</option>
            <option value={1}>Mine</option>
          </select>
        </div>
      </div>
      {recipies && recipies.length === 0 && (
        <div className="flex flex-col items-center gap-5">
          <h1 className="text-center text-2xl font-bold mt-10">
            No recipies found!
          </h1>
          <p className="text-center mt-2 opacity-80">
            Please add some recipies to see them here.
          </p>
          <Link to="/create" className="btn btn-secondary mx-auto">
            Add new Recipe
          </Link>
        </div>
      )}
      {recipies && <RecipeList recipies={recipies} />}
    </section>
  );
}

export default Home;
