import React, { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "KASVATA":
      return { laskuri: state.laskuri + 1 };
    case "VAHENNA":
      return { laskuri: state.laskuri - 1 };
    case "NOLLAA":
      return { laskuri: 0 };
    default:
      return state;
  }
}

const initialState = { laskuri: 0 };

function Naytto({ arvo }) {
  return <h1>Laskurin arvo: {arvo}</h1>;
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <Naytto arvo={state.laskuri} />

      <div style={{ marginTop: "1rem" }}>
        <button onClick={() => dispatch({ type: "KASVATA" })}>+1</button>
        <button
          onClick={() => dispatch({ type: "VAHENNA" })}
          style={{ marginLeft: "0.5rem" }}
        >
          -1
        </button>
        <button
          onClick={() => dispatch({ type: "NOLLAA" })}
          style={{ marginLeft: "0.5rem" }}
        >
          Nollaa
        </button>
      </div>
    </div>
  );
}
