import React, { useEffect, useState } from "react";

interface MarkerProps {
  i: number;
  j: number;
  boardState: any;
  setBoardMarkerState: any;
  player: any;
  setPlayer: any;
}

interface BoardProps {
  boardSize: number;
}

let winSet: any;

function winEstimater(dim: number) {
  let winningStates = [];

  // horizontal winning states
  for (let i=0; i < dim; i++) {
    let newWinningState = [];
    for (let j=0; j < dim; j++) {
      newWinningState.push([i, j]);
    }
    winningStates.push(newWinningState);
  }

  // vertical winning states
  for (let i=0; i < dim; i++) {
    let newWinningState = [];
    for (let j=0; j < dim; j++) {
      newWinningState.push([j, i]);
    }
    winningStates.push(newWinningState)
  }

  // diagnal winning states
  let newWinningState = [];
  for (let i=0; i < dim; i++) {
    newWinningState.push([i, i]); 
  }
  winningStates.push(newWinningState)

  newWinningState = [];
  for (let i=0; i < dim; i++) {
    newWinningState.push([i, (dim-1)-i]); 
  }
  winningStates.push(newWinningState)

  winSet = winningStates;
}

const Marker: React.FC<MarkerProps> = ({i, j, boardState, setBoardMarkerState, player, setPlayer}) => {
  const handleClick = () => {
    // if marker is set than return
    if (["X", "O"].includes(boardState[i][j]) ) {
      return
    }
    // if new marker .. make a new board
    let newBoard = [...boardState];

    if(player) {
      newBoard[i][j] = "X";
    } else {
      newBoard[i][j] = "O";
    }

    setBoardMarkerState(newBoard);
    setPlayer(!player);
  }

  return (
    <div style={{
      display: 'inline-block',
      outline: '1px solid black',
      margin: '5px',
      padding: '30px'
    }} onClick={handleClick}>
      {boardState[i][j]}
    </div>
  )
}

const Board: React.FC<BoardProps> = ({boardSize}) => {
  const initail: string[][] = [[]];
  const [boardState, setBoardState] = useState(initail);
  const [player, setPlayer] = useState(true);


  useEffect(()=> {
    if(boardSize > 0) {
      setBoardState(Array.from({ length: boardSize }, () => new Array(boardSize).fill("--")))
    }
  }, [boardSize])

  let winner = "Winner: --- ";

  if (winSet && boardState.length === boardSize) {
    let firstMark: string = "";
    let currentMark: string = "";
    for (const winningSet of winSet) {
      for (const [i, tuple] of winningSet.entries()) {
        if (i === 0) {
          firstMark = boardState[tuple[0]][tuple[1]];
          continue;
        }
        currentMark = boardState[tuple[0]][tuple[1]];

        if (firstMark === "--") { break }
        if (firstMark !== currentMark) {break}

        if ((i+1) === boardSize) {
          winner = `Winner: ${currentMark}`;
        }
      }
    }
  }

  return (
    <>
      {
        boardState.map((x, i) => (
          x.map((_, j) => (
            <>
              <div style={{
                display: "inline-block"
              }} key={`${i}${j}`}> 
                <Marker 
                  i={i}
                  j={j}
                  boardState={boardState}
                  setBoardMarkerState={setBoardState} 
                  player={player}
                  setPlayer={setPlayer}
                />
                
              </div>
              { ((j+1) % Number(boardSize)) === 0 && <br /> }
            </>
          ))
        ))  
      }
      {boardSize > 0 ? winner : ""}
    </>
  )
}

function App() {
  const [boardSize, setBoardSize] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const handleClick = (event: any) => {
    event.preventDefault();
    setBoardSize(Number(inputValue));
    winEstimater(Number(inputValue));
    setInputValue("");
  };

  
  return (
    <>
      <form onSubmit={handleClick}>
        <input 
          type="text"
          value={inputValue}
          style={{
            display: "block"
          }}
          onChange={(e) => {
            setInputValue(e.target.value)
          }}
        />
        <button type="submit">submit</button>
      </form>
      <Board boardSize={boardSize}/>
    </>
  )
}

export default App
