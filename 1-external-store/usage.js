import { createStore } from "./index";

const store = createStore((set) => ({
    count: 0,
    inc: () => set((state) => ({ count: state.count + 1 }))
}));

const unsub = store.subscribe(() => {
  console.log('changed:', store.getState().count);
});

store.getState().inc(); // "changed: 1"
store.getState().inc(); // "changed: 2"

unsub();

store.getState().inc(); // NOTHING