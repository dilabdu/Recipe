import { auth } from "../firebase/config";

function Comments({ recipe }) {
  const author = auth.currentUser;
  return (
    <>
      {recipe && recipe.comments?.length > 0 && (
        <div className="mt-5">
          <h3>Comments:</h3>
          {recipe &&
            recipe.comments?.map((comment) => {
              return (
                <div
                  className={`chat ${comment.author.uid === author.uid && "chat-end"}`}
                  key={comment.id}
                >
                  <div className="chat-image avatar">
                    <div className="w-10 rounded-full">
                      <img
                        alt={comment.author.name}
                        src={comment.author.photoURl}
                      />
                    </div>
                  </div>
                  <div className="chat-header">{comment.author.name}</div>
                  <div className="chat-bubble">{comment.text}</div>
                </div>
              );
            })}
        </div>
      )}
    </>
  );
}

export default Comments;
