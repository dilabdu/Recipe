import { useState } from "react";
import { FaPlus } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { serverTimestamp } from "firebase/firestore";
import { auth } from "../firebase/config";
import { toast } from "sonner";
import { useFireStore } from "../hooks/useFireStore";
import InputFiled from "../components/inputs/InputFiled";
import TextArea from "../components/inputs/TextArea";

function Create() {
  const uid = auth.currentUser.uid;
  const navigate = useNavigate();
  const { addDocument, isPending } = useFireStore("recipies");
  const [ingredient, setIngredient] = useState("");
  const [ingredients, setIngredients] = useState([]);

  const addIngredient = (e) => {
    e.preventDefault();
    if (!ingredients.includes(ingredient.toLocaleLowerCase())) {
      setIngredients((prev) => [...prev, ingredient.toLowerCase()]);
      toast.success("Ingredient added!");
    } else {
      toast.error("Ingredient already exists!");
    }
    setIngredient("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries);

    await addDocument(null, {
      ...data,
      ingredients,
      uid,
      comments: [],
      createdAt: serverTimestamp(),
    }).then(() => {
      navigate("/");
    });
  };

  return (
    <section className="py-10">
      <div className="align-content">
        <h1 className="text-3xl text-center mb-5">Create new Recipe</h1>
        <form onSubmit={handleSubmit} className="w-96 mx-auto">
          <InputFiled
            label="Title"
            type="text"
            placeholder="Plov, Manti,"
            name="title"
          />
          {/* COOKING TIME */}
          <InputFiled
            label="Cooking time"
            type="number"
            placeholder="59"
            name="Cooking time"
            required
          />
          {/* DESCRIPTION */}
          <TextArea
            name="Description"
            placeholder="A delicious recipe for..."
          />
          {/* INGREDIENTS */}
          <div className="flex flex-col gap-1 mt-4">
            <span>Ingredients:</span>
            <div className="flex gap-2 items-center">
              <input
                onChange={(e) => setIngredient(e.target.value)}
                value={ingredient}
                type="text"
                className="input"
                placeholder="Meat, Rice, Onion"
                required
              />
              <button onClick={addIngredient} className="btn btn-secondary">
                <FaPlus className="mr-1" /> Add
              </button>
            </div>
            <span className="opacity-50 text-sm">
              {ingredients.length ? (
                ingredients.map((ing) => {
                  return <i key={ing}>{ing}</i>;
                })
              ) : (
                <span className="italic">No Ingredients Yet !</span>
              )}
            </span>
          </div>
          <TextArea
            name="Steps"
            placeholder="1. Preheat oven to 350°F. 2. Mix ingredients..."
          />
          <InputFiled
            label="Image URL"
            type="url"
            placeholder="https://example.com/image.jpg"
            name="Cooking time"
            required
          />

          {!isPending && (
            <button type="submit" className="btn btn-primary mt-4 w-full">
              Create
            </button>
          )}
          {isPending && (
            <button
              type="submit"
              disabled
              className="btn btn-primary mt-4 w-full"
            >
              Create...
            </button>
          )}
        </form>
      </div>
    </section>
  );
}

export default Create;
