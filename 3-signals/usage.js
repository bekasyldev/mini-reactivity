import { createSignal, createEffect, createMemo } from "./index";

const [count, setCount] = createSignal(0);
const [multiplier, setMultiplier] = createSignal(2);

const doubled = createMemo(() => count() * multiplier());

createEffect(() => {
    console.log("count:", count(), "doubled:", doubled());
});
// logs: count: 0 doubled: 0

setCount(1); // logs: count: 1 doubled: 2
setCount(2); // logs: count: 2 doubled: 4
setMultiplier(3); // logs: count: 2 doubled: 6
