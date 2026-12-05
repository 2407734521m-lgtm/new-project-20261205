import storage from '@system.storage'

const KEY = 'miku_pet_state'
const DEFAULT_STATE = {
  affection: 20,
  energy: 85,
  boredom: 10,
  mood: 'happy',
  lastInteraction: 0,
  lastDriftAt: 0,
  lastBedtimeDate: '',
  lastFocusDate: ''
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

export function loadState(callback) {
  storage.get({
    key: KEY,
    default: JSON.stringify(DEFAULT_STATE),
    success: function (raw) {
      try {
        const state = Object.assign({}, DEFAULT_STATE, JSON.parse(raw || '{}'))
        const now = Date.now()
        if (!state.lastInteraction) state.lastInteraction = now
        if (!state.lastDriftAt) state.lastDriftAt = now
        callback(state)
      } catch (e) {
        const now = Date.now()
        callback(Object.assign({}, DEFAULT_STATE, { lastInteraction: now, lastDriftAt: now }))
      }
    },
    fail: function () {
      const now = Date.now()
      callback(Object.assign({}, DEFAULT_STATE, { lastInteraction: now, lastDriftAt: now }))
    }
  })
}

export function saveState(state) {
  storage.set({
    key: KEY,
    value: JSON.stringify(state),
    fail: function (err, code) {
      console.log('state save failed', code)
    }
  })
}

export function applyIdleDrift(state, now) {
  const last = Number(state.lastDriftAt || now)
  const minutes = Math.max(0, Math.floor((now - last) / 60000))
  if (minutes < 1) return state
  return Object.assign({}, state, {
    lastDriftAt: last + minutes * 60000,
    boredom: clamp(Number(state.boredom || 0) + Math.min(4, minutes * 0.4), 0, 100),
    energy: clamp(Number(state.energy || 0) - Math.min(3, minutes * 0.15), 0, 100)
  })
}

export function registerInteraction(state, now) {
  return Object.assign({}, state, {
    affection: clamp(Number(state.affection || 0) + 1, 0, 100),
    boredom: clamp(Number(state.boredom || 0) - 8, 0, 100),
    energy: clamp(Number(state.energy || 0) + 2, 0, 100),
    lastInteraction: now
  })
}
