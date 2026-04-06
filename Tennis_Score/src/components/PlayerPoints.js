import { useSelector } from 'react-redux';
import { selectGamesWonByPlayer } from '../store/selectors';

export function PlayerPoints() {
  const player1Games = useSelector((state) =>
    selectGamesWonByPlayer(state, 'player1')
  );
  const player2Games = useSelector((state) =>
    selectGamesWonByPlayer(state, 'player2')
  );

  return (
    <p className="player-games">
      <span>Jeux gagnes (J1 - J2)</span>
      <span>
        {player1Games} - {player2Games}
      </span>
    </p>
  );
}