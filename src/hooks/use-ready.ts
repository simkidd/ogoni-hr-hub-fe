import { useSyncExternalStore } from "react";

const never = () => () => {};

/**
 * False until the page can handle clicks. Before that, the browser submits a form by itself
 * and puts every field in the address, passwords included. So a submit button waits for this.
 */
export const useReady = () =>
  useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
