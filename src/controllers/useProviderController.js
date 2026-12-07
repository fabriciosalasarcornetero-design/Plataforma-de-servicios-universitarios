import { getProvider } from "../models/providers";
import { getServicesByProvider, sampleReviews } from "../models/services";
import { useUI } from "./UIController";

export function useProviderController(id) {
  const provider = getProvider(id);
  const { openRequest } = useUI();

  if (!provider) return { provider: null };

  const providerServices = getServicesByProvider(provider.id);
  return {
    provider,
    providerServices,
    reviews: sampleReviews,
    requestFirstService: () => openRequest(providerServices[0]),
  };
}
