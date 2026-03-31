function NoComments({ recipe }) {
  return (
    <>
      {recipe && recipe.comments?.length === 0 && (
        <div className="my-5">
          <h3>Comments:</h3>
          <p className="italic opacity-70">No comments yet...</p>
        </div>
      )}
    </>
  );
}

export default NoComments;
