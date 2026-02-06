import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useRecords() {
  return useQuery({
    queryKey: [api.records.list.path],
    queryFn: async () => {
      const res = await fetch(api.records.list.path);
      if (!res.ok) {
        if (res.status === 403) throw new Error("Access denied: Insufficient permissions");
        throw new Error("Failed to fetch records");
      }
      return api.records.list.responses[200].parse(await res.json());
    },
  });
}
