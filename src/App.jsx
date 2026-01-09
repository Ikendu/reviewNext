import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  // addWithPosition,
} from "./features/counter/counterSlice";
import { useState } from "react";
import Users from "./components/Users";

export default function App() {
  const items = useSelector((state) => state.counter.items);
  const dispatch = useDispatch();
  const [content, setContent] = useState();

  return (
    <div>
      <h1>Reduxcer</h1>
      <h3>
        {items.map((item, id) => (
          <div key={id}>
            <p>{item}</p>
          </div>
        ))}
      </h3>
      <input type="text" onChange={(e) => setContent(e.target.value)} />
      <button onClick={() => dispatch(increment(content))}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <Users />
    </div>
  );
}
