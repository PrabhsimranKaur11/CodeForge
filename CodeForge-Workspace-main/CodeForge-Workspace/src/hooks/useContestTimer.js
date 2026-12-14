import { useReducer, useEffect } from 'react';

export const TIMER_ACTIONS = {
  TICK: 'TICK',
  PAUSE: 'PAUSE',
  RESUME: 'RESUME',
  RESET: 'RESET',
  SET_TIME: 'SET_TIME',
};

function timerReducer(state, action) {
  switch (action.type) {
    case TIMER_ACTIONS.TICK: {
      if (state.isPaused || state.isFinished) return state;
      const { hours, minutes, seconds } = state;
      if (seconds > 0) {
        return { ...state, seconds: seconds - 1 };
      }
      if (minutes > 0) {
        return { ...state, minutes: minutes - 1, seconds: 59 };
      }
      if (hours > 0) {
        return { ...state, hours: hours - 1, minutes: 59, seconds: 59 };
      }
      return { ...state, hours: 0, minutes: 0, seconds: 0, isFinished: true };
    }
    case TIMER_ACTIONS.PAUSE:
      return { ...state, isPaused: true };
    case TIMER_ACTIONS.RESUME:
      return { ...state, isPaused: false };
    case TIMER_ACTIONS.RESET:
      return {
        hours: action.payload?.hours ?? 2,
        minutes: action.payload?.minutes ?? 0,
        seconds: action.payload?.seconds ?? 0,
        isPaused: false,
        isFinished: false,
      };
    case TIMER_ACTIONS.SET_TIME:
      return {
        ...state,
        hours: action.payload.hours ?? state.hours,
        minutes: action.payload.minutes ?? state.minutes,
        seconds: action.payload.seconds ?? state.seconds,
      };
    default:
      return state;
  }
}

export function useContestTimer(initialTime = { hours: 27, minutes: 42, seconds: 15 }) {
  const [state, dispatch] = useReducer(timerReducer, {
    hours: initialTime.hours ?? 0,
    minutes: initialTime.minutes ?? 0,
    seconds: initialTime.seconds ?? 0,
    isPaused: false,
    isFinished: false,
  });

  useEffect(() => {
    if (state.isPaused || state.isFinished) return;
    const interval = setInterval(() => {
      dispatch({ type: TIMER_ACTIONS.TICK });
    }, 1000);
    return () => clearInterval(interval);
  }, [state.isPaused, state.isFinished]);

  return {
    hours: state.hours,
    minutes: state.minutes,
    seconds: state.seconds,
    isPaused: state.isPaused,
    isFinished: state.isFinished,
    pause: () => dispatch({ type: TIMER_ACTIONS.PAUSE }),
    resume: () => dispatch({ type: TIMER_ACTIONS.RESUME }),
    reset: (newTime) => dispatch({ type: TIMER_ACTIONS.RESET, payload: newTime }),
  };
}

export default useContestTimer;
