import { configureStore, createAction, createReducer } from '@reduxjs/toolkit';

const initialState = {
  player1: 0,
  player2: 0,
  advantage: null,
  winner: null,
  playing: true,
  history: [],
};

export const playPause = createAction('playPause');
export const restartGame = createAction('restart');
export const pointScored = createAction('pointScored', (player) => ({
  payload: { player },
}));

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(restartGame, (state) => {
      if (state.winner) {
        state.history.push({ winner: state.winner, playedAt: Date.now() });
      }

      state.player1 = 0;
      state.player2 = 0;
      state.advantage = null;
      state.winner = null;
      state.playing = true;
    })
    .addCase(playPause, (state) => {
      if (state.winner) {
        return;
      }

      state.playing = !state.playing;
    })
    .addCase(pointScored, (state, action) => {
      const player = action.payload.player;
      const otherPlayer = player === 'player1' ? 'player2' : 'player1';

      if (state.winner || state.playing === false) {
        return;
      }

      const currentPlayerScore = state[player];

      if (currentPlayerScore <= 15) {
        state[player] = currentPlayerScore + 15;
        return;
      }

      if (currentPlayerScore === 30) {
        state[player] = 40;
        return;
      }

      if (currentPlayerScore === 40) {
        if (state[otherPlayer] !== 40) {
          state.winner = player;
          return;
        }

        if (state.advantage === player) {
          state.winner = player;
          return;
        }

        if (state.advantage === null) {
          state.advantage = player;
          return;
        }

        state.advantage = null;
      }
    });
});

export const store = configureStore({
  reducer,
});