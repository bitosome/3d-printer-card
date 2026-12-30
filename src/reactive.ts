import type { ReactiveControllerHost } from "lit";

/** `@state()` for a field of a controller: a changed value redraws the host. */
export function reactive(prototype: object, name: string): void {
  const values = new WeakMap<object, unknown>();
  Object.defineProperty(prototype, name, {
    get(this: object) {
      return values.get(this);
    },
    set(this: { host: ReactiveControllerHost }, value: unknown) {
      if (Object.is(values.get(this), value)) return;
      values.set(this, value);
      this.host.requestUpdate();
    },
  });
}
