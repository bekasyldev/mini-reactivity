const { useSyncExternalStore } = require("react");

export function createStore(initializer) {
    let state;
    const listeners = new Set();

    const set = (partial) => {
        const nextState = typeof partial === 'function'
            ? partial(state)
            : partial;

        state = { ...state, ...nextState };
        listeners.forEach(observer => observer());
    };

    state = initializer(set);

    function getState() {
        return state
    }

    function subscribe(listener) {
        listeners.add(listener)
        return () => listeners.delete(listener);
    }

    function useStore(selector) {
        return useSyncExternalStore(subscribe, () => selector(getState()))
    }

    return { getState, subscribe, useStore };
}
