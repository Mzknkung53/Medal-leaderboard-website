declare module 'nprogress' {
    const NProgress: {
      start: () => void;
      done: () => void;
      set: (n: number) => void;
      configure: (options: Record<string, any>) => void;
      isStarted: () => boolean;
    };
  
    export default NProgress;
  }
  