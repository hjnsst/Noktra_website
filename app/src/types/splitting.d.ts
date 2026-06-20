declare module 'splitting' {
  interface SplittingOptions {
    target?: string | Element | Element[];
    by?: string;
    key?: string | null;
  }
  interface SplittingResult {
    el: Element;
    chars: HTMLElement[];
    words: HTMLElement[];
  }
  function Splitting(options?: SplittingOptions): SplittingResult[];
  export default Splitting;
}
