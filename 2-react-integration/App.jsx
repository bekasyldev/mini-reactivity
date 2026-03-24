import { createStore } from "./store";

const store = createStore((set) => ({
    count: 0,
    inc: () => set((state) => ({ count: state.count + 1 })),
    dec: () => set((state) => ({ count: state.count - 1 })),
}));

function Counter() {
    const count = store.useStore((s) => s.count);
    const inc = store.useStore((s) => s.inc);
    const dec = store.useStore((s) => s.dec);

    return (
        <div>
            <button onClick={dec}>-</button>
            <span> {count} </span>
            <button onClick={inc}>+</button>
        </div>
    );
}

export default function App() {
    return (
        <>
            <Counter />
            <Counter />
        </>
    );
}
