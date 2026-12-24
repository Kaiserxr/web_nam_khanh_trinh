/** First stop for keyboard users: jumps past the menu. Hidden until focused. */
const SkipLink = () => (
  <a
    href="#main"
    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:border focus:border-cool-grey focus:bg-page focus:px-5 focus:py-3 focus:font-medium focus:text-off-black focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-highlight-orange"
  >
    Skip to content
  </a>
);

export default SkipLink;
