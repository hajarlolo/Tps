import { useSelector } from 'react-redux';
import { selectPlayerScoreById } from '../store/selectors';

export function PlayerScore({ playerId, label }) {
  const score = useSelector((state) => selectPlayerScoreById(state, playerId));

  return (
    <p className="player-score">
      <span>{label}</span>
      <span>{score}</span>
    </p>
  );
}