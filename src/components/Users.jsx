import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "../features/users/userSlice";
import { useEffect } from "react";

export default function Users() {
  const { lists, pending, error } = useSelector((state) => state.users);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  //   console.log(lists);

  return (
    <div>
      {pending && <h4>Loading...</h4>}
      <h3>
        {lists.map((user, id) => (
          <div key={id}>{user?.name}</div>
        ))}
      </h3>
    </div>
  );
}
