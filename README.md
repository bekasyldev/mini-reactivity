# Mini Reactivity from Scratch

Built to understand how Zustand and signal-based 
systems work under the hood.

## What's inside

### 1. External store (mini Zustand)
A ~30 line implementation of Zustand's core:
- State held outside React
- Subscribe/unsubscribe pattern
- Selector-based re-render optimization via useSyncExternalStore

### 2. React integration  
Connecting the store to React components with fine-grained
updates — changing count doesn't re-render the name component.

### 3. Signals
Fine-grained reactivity from scratch:
- Automatic dependency tracking via currentEffect
- createSignal, createEffect, createMemo
- The nested effects bug and fix

You can read about it here: [link](https://docs.solidjs.com/advanced-concepts/fine-grained-reactivity)

## Key things I learned
- Object.is is what decides whether a component re-renders
- The selector doesn't live in the store — React compares snapshots
- Nested effects require save/restore of currentEffect, not null
- Batching is just: collect updates, flush once at the end

### Trade-offs(my note)
The subscription/observer approach is a solid centralized model that abstracts reactivity cleanly. The main risk is performance at scale — if there are too many subscriptions firing on every update without careful selector design, you end up notifying components that don't need to update.

Compared to React's virtual DOM approach, signals are more efficient for targeted updates because they skip the component function entirely and update only the exact DOM node that depends on the changed value. React re-runs the whole component function and diffs the output — which is more work even with memoization.

React's compiler (useMemo, useCallback, React.memo) adds some of this optimization at build time, but it's still working within the component-as-unit model. Signals sidestep that entirely by making the individual expression the reactive unit.

My take: the signals approach is architecturally cleaner for UI reactivity. The fact that Angular, Vue, Svelte, and Solid have all independently converged on it suggests the industry agrees.