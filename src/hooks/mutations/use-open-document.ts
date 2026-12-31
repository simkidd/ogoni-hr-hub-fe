import { useMutation } from "@tanstack/react-query";
import { recordApi } from "@/lib/api/record.api";

/** Opens a document in a new tab. The tab is opened before asking for the link, or browsers block it. */
export function useOpenDocument() {
  return useMutation({
    mutationFn: async (id: string) => {
      const tab = window.open("", "_blank");
      try {
        const { url } = await recordApi.documentLink(id);
        if (tab) {
          tab.opener = null;
          tab.location.href = url;
        } else window.location.assign(url);
      } catch (e) {
        tab?.close();
        throw e;
      }
    },
  });
}
