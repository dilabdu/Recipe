import { useState } from "react";
import { useFireStore } from "../hooks/useFireStore";
import { auth } from "../firebase/config";

function AddComment({ recipe }) {
  const [comment, setComment] = useState("");
  const author = auth.currentUser;
  const { updateDocument } = useFireStore("recipies");
  const handlesubmit = (e) => {
    e.preventDefault();
    updateDocument(recipe.id, {
      comments: [
        ...(recipe.comments || []),
        {
          text: comment,
          author: {
            name: author.displayName,
            uid: author.uid,
            photoURl: author.photoURL,
          },
          createdAt: new Date().getTime(),
          id: uuidv4(),
        },
      ],
    });
    setComment("");
  };
  return (
    <div>
      <h3>Add Comment:</h3>
      <form onSubmit={handlesubmit}>
        <textarea
          className="textarea w-full resize-none"
          placeholder="Write your comment here..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="submit" className="btn btn-secondary mt-2">
          Add Comment
        </button>
      </form>
    </div>
  );
}

export default AddComment;
