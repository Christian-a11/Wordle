import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput/GuessInput";
import GuessResult from "../GuessResult/GuessResult";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import WinBanner from "../WinBanner/WinBanner";
import LostBanner from "../LostBanner/LostBanner";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  // status can be 'playing', 'won', 'lost'
  const [status, setStatus] = React.useState("playing");
  const [guesses, setGuesses] = React.useState([]);
  function handleSubmitGuesses(guess) {
    setGuesses([...guesses, guess]);
    if (guess === answer) {
      setStatus("win");
    } else if (guesses.length + 1 === NUM_OF_GUESSES_ALLOWED) {
      setStatus(`lost`);
    }
  }

  return (
    <>
      <GuessResult guesses={guesses} answer={answer} />
      <GuessInput handleSubmitGuesses={handleSubmitGuesses} status={status} />
      {status === "win" && <WinBanner numberOfGuesses={guesses.length} />}
      {status === "lost" && <LostBanner answer={answer} />}
    </>
  );
}

export default Game;
