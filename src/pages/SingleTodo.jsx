import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
function SingleTodo() {
  const { id } = useParams();
  const {
    data: todo,
    isPending,
    error,
  } = useFetch("https://jsonplaceholder.typicode.com/todos/" + id);
  console.log(todo);
  return (
    <>
      {todo && (
        <>
          <div>
            <h4>{todo.title}</h4>
          </div>
        </>
      )}
    </>
  );
}

export default SingleTodo;
