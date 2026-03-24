let currentEffect = null;

function createSignal(initVal) {
    let state = initVal;
    const subscribers = new Set();


    function getter() {
        if (currentEffect) subscribers.add(currentEffect);
        return state;
    }

    function setter(newVal) {
        state = newVal;
        subscribers.forEach(subs => subs());
    }

    return [getter, setter]
}

function createEffect(func) {
    const prevEffect = currentEffect;
    currentEffect = func;
    func()
    currentEffect = prevEffect();
}

function createMemo(func) {
    const [s, set] = createSignal();
    createEffect(() => set(func()));
    return s
}