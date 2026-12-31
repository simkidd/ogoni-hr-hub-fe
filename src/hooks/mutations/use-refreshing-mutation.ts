import { useMutation, useQueryClient } from "@tanstack/react-query";

/** Runs a change, then reloads everything whose key starts with one of `listKeys`. */
export function useRefreshingMutation<Input, Result>(
  mutationFn: (input: Input) => Promise<Result>,
  ...listKeys: string[]
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () =>
      Promise.all(
        listKeys.map((key) =>
          queryClient.invalidateQueries({ queryKey: [key] }),
        ),
      ),
  });
}
