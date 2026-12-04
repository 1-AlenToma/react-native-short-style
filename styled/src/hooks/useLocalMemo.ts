import * as React from "react";

type ILocalMemo = {
  memKey<T extends Object | Function>(key: string, fn: T, ...deps: any[]): T;
  memoKey<T>(key: string, fn: () => T, ...deps: any[]): T;
  memo<T>(fn: () => T, ...deps: any[]): T;
  mem<T extends Object | Function>(fn: T, ...deps: any[]): T;
  locMem<T extends Object | Function>(fn: T, ...deps: any[]): T;
  locMemo<T>(fn: () => T, ...deps: any[]): T;
};

class LocalMemory {
  private cacheNumber: { value: any; deps: any[]; baseDeps: any[] }[] = [];
  private cashKeys: Record<string, { value: any; deps: any[]; baseDeps: any[] }> = {};
  private baseDeps: any[] = [];
  index: number = 0;
  readonly funcs: ILocalMemo;

  constructor() {
    // Bind once in constructor instead of creating 6 new bound functions on every render!
    this.funcs = {
      mem: this.mem.bind(this),
      memo: this.memo.bind(this),
      memKey: this.memKey.bind(this),
      memoKey: this.memoKey.bind(this),
      locMem: this.memKey.bind(this) as unknown as typeof this.mem,
      locMemo: this.memoKey.bind(this) as unknown as typeof this.memo,
    };
  }

  sync(baseDeps: any[]) {
    this.baseDeps = baseDeps;
    this.index = 0;
  }

  private hasChanged(prev: { deps: any[]; baseDeps: any[] } | undefined, deps: any[]): boolean {
    if (!prev) return true;
    if (prev.baseDeps.length !== this.baseDeps.length || prev.deps.length !== deps.length) return true;
    for (let i = 0; i < this.baseDeps.length; i++) {
      if (!Object.is(this.baseDeps[i], prev.baseDeps[i])) return true;
    }
    for (let i = 0; i < deps.length; i++) {
      if (!Object.is(deps[i], prev.deps[i])) return true;
    }
    return false;
  }

  memKey<T>(key: string, fn: T, ...deps: any[]): T {
    if (this.hasChanged(this.cashKeys[key], deps)) {
      this.cashKeys[key] = { deps, baseDeps: this.baseDeps, value: fn };
    }
    return this.cashKeys[key].value;
  }

  memoKey<T>(key: string, fn: () => T, ...deps: any[]): T {
    if (this.hasChanged(this.cashKeys[key], deps)) {
      this.cashKeys[key] = { deps, baseDeps: this.baseDeps, value: fn() };
    }
    return this.cashKeys[key].value;
  }

  memo<T>(fn: () => T, ...deps: any[]): T {
    const i = this.index++;
    if (this.hasChanged(this.cacheNumber[i], deps)) {
      this.cacheNumber[i] = { deps, baseDeps: this.baseDeps, value: fn() };
    }
    return this.cacheNumber[i].value;
  }

  mem<T>(fn: T, ...deps: any[]): T {
    const i = this.index++;
    if (this.hasChanged(this.cacheNumber[i], deps)) {
      this.cacheNumber[i] = { deps, baseDeps: this.baseDeps, value: fn };
    }
    return this.cacheNumber[i].value;
  }
}

export const useLocalMemo = (...baseDeps: any[]) => {
  const item = React.useRef<LocalMemory | null>(null);
  if (!item.current) {
    item.current = new LocalMemory();
  }
  item.current.sync(baseDeps);
  return item.current.funcs;
};
