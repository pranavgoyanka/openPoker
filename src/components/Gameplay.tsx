import { useState } from "react";
import { GameplayProps } from "../interfaces";

const round2 = (n: number) => Math.round(n * 100) / 100;

const Gameplay = ({ buyin, players, setStartGame }: GameplayProps) => {
  const [winnings, setWinnings] = useState<number[]>(() =>
    players.map(() => 0),
  );
  const [totalPot, setTotalPot] = useState(0);
  const [leader, setLeader] = useState("no one");
  const [splitMode, setSplitMode] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);

  // Every player puts in the buy-in; the pot is shared equally among winners.
  const awardPot = (winners: number[]) => {
    if (winners.length === 0) return;

    const pot = players.length * buyin;
    const share = pot / winners.length;

    const tempWin = winnings.map((w, i) =>
      round2(w - buyin + (winners.includes(i) ? share : 0)),
    );

    setWinnings(tempWin);
    setTotalPot((oldPot) => oldPot + pot);

    const maxIndex = tempWin.reduce(
      (maxIdx, num, idx, arr) => (num > arr[maxIdx] ? idx : maxIdx),
      0,
    );
    setLeader(players[maxIndex]);
  };

  const onPlayerClick = (index: number) => {
    if (!splitMode) {
      awardPot([index]);
      return;
    }
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const exitSplitMode = () => {
    setSplitMode(false);
    setSelected([]);
  };

  return (
    <>
      <p className="text-right mt-2">
        {"Buy In: "}
        {buyin}
      </p>
      <p className="text-right">
        {"Total Pot: "}
        {totalPot}
      </p>
      <p className="text-right text-fuchsia-300 font-bold">
        {"Leader: "}
        {leader}
      </p>

      <div className="mt-5">
        {players.map((player, index) => (
          <p className="m-[10px] " key={index}>
            <button
              style={
                selected.includes(index)
                  ? {
                      backgroundColor: "#f0abfc",
                      outlineColor: "#c026d3",
                      fontWeight: "bold",
                    }
                  : undefined
              }
              onClick={() => onPlayerClick(index)}
            >
              {splitMode && selected.includes(index) ? "✓ " : ""}
              {player} ({winnings[index]})
            </button>
          </p>
        ))}
      </div>

      {splitMode ? (
        <div className="mt-[10px]">
          <p className="text-sm mb-2">
            Select the players splitting the pot
          </p>
          <button
            className="m-[5px] bg-fuchsia-300 hoverable"
            disabled={selected.length === 0}
            onClick={() => {
              awardPot(selected);
              exitSplitMode();
            }}
          >
            Confirm Split
          </button>
          <button className="m-[5px] hoverable" onClick={exitSplitMode}>
            Cancel
          </button>
        </div>
      ) : (
        <button
          className="mt-[10px] hoverable"
          onClick={() => setSplitMode(true)}
        >
          Split Pot
        </button>
      )}

      <p>
        <button
          className="mt-[20px] bg-red-300 hoverable "
          onClick={() => {
            setStartGame(false);
          }}
        >
          End Game
        </button>
      </p>
    </>
  );
};

export default Gameplay;
