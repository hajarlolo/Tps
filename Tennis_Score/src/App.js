import { PlayPauseButton } from './components/PlayPauseButton';
import { Display } from './components/Display';
import { ResetButton } from './components/ResetButton';
import { PointScoredButton } from './components/PointScoredButton';
import { PlayerScore } from './components/PlayerScore';
import { PlayerPoints } from './components/PlayerPoints';

function App() {
  return (
    <div>
      <Display />
      <PlayerScore playerId="player1" label="Joueur 1" />
      <PlayerScore playerId="player2" label="Joueur 2" />
      <PlayerPoints />
      <div className="buttons-row">
        <PointScoredButton playerId="player1">Point Joueur 1</PointScoredButton>
        <PointScoredButton playerId="player2">Point Joueur 2</PointScoredButton>
      </div>
      <div className="buttons-row">
        <ResetButton />
        <PlayPauseButton />
      </div>
    </div>
  );
}

export default App;
