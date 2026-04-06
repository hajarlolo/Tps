export const selectGameIsPlaying = (state) => state.playing;
export const selectWinner = (state) => state.winner;
export const selectPlayer1Score = (state) => state.player1;
export const selectPlayer2Score = (state) => state.player2;
export const selectAdvantage = (state) => state.advantage;
export const selectHistory = (state) => state.history;

export const selectPlayerScoreById = (state, playerId) => state[playerId];

export const selectGamesWonByPlayer = (state, playerId) =>
  state.history.filter((game) => game.winner === playerId).length;