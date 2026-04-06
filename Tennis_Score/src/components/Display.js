import { useSelector } from 'react-redux';
import {
  selectAdvantage,
  selectGameIsPlaying,
  selectPlayer1Score,
  selectPlayer2Score,
  selectWinner,
} from '../store/selectors';

export function Display() {
  const gameIsPlaying = useSelector(selectGameIsPlaying);
  const winner = useSelector(selectWinner);
  const player1Score = useSelector(selectPlayer1Score);
  const player2Score = useSelector(selectPlayer2Score);
  const advantage = useSelector(selectAdvantage);

  if (winner) {
    if (winner === 'player1') {
      return <p className="display">Joueur 1 gagne</p>;
    }

    return <p className="display">Joueur 2 gagne</p>;
  }

  if (gameIsPlaying === false) {
    return <p className="display">C'est la pause</p>;
  }

  let text = 'Le score est: ' + player1Score + ' - ' + player2Score;
  if (advantage) {
    if (advantage === 'player1') {
      text += ' avantage joueur 1';
    } else {
      text += ' avantage joueur 2';
    }
  }

  return <p className="display">{text}</p>;
}