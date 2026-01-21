// import { createContext, useContext, useEffect, useState } from "react";

// const BoardContext = createContext();

// const initialBoard = {
//   columns: {
//     todo: { id: "todo", title: "To Do", tasks: [] },
//     doing: { id: "doing", title: "Doing", tasks: [] },
//     done: { id: "done", title: "Done", tasks: [] }
//   },
//   tasks: {}
// };

// export function BoardProvider({ children }) {
//   const [board, setBoard] = useState(() => {
//     const saved = localStorage.getItem("trello-board");
//     return saved ? JSON.parse(saved) : initialBoard;
//   });

//   useEffect(() => {
//     localStorage.setItem("trello-board", JSON.stringify(board));
//   }, [board]);

//   return (
//     <BoardContext.Provider value={{ board, setBoard }}>
//       {children}
//     </BoardContext.Provider>
//   );
// }

// /* 👇 THIS EXPORT IS THE KEY */
// export function useBoard() {
//   return useContext(BoardContext);
// }
