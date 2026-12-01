import { decorate } from "@/decorators";
import useCustomSWR from "@/swr/use-custom-swr";

export function useMyAvailable(isReady = false, params = {}) {
  const swr = useCustomSWR(
    isReady,
    "/api/v1/liff/gift_campaign_customers/my_available",
    true,
    null,
    params,
  );
  const data = swr.data?.gift_campaign_customers
    ? decorate(swr.data?.gift_campaign_customers, "giftCampaignCustomer")
    : [];

  return {
    ...swr,
    data,
  };
}

export function useMyGifts(isReady = false, params = {}) {
  const swr = useCustomSWR(
    isReady,
    "/api/v1/liff/gift_campaign_customers/my_gifts",
    true,
    null,
    params,
  );
  const data = swr.data?.gift_campaign_customers
    ? decorate(swr.data?.gift_campaign_customers, "giftCampaignCustomer")
    : [];

  return {
    ...swr,
    data,
  };
}

export function useGiftCampaignCustomerCounts(isReady = false, params = {}) {
  const swr = useCustomSWR(
    isReady,
    "/api/v1/liff/gift_campaign_customers/counts",
    true,
    null,
    params,
  );
  const data = swr.data;

  return {
    ...swr,
    data,
  };
}

export function useMyAvailableInfo(isReady = false, id, params = {}) {
  const swr = useCustomSWR(
    isReady && !!id,
    `/api/v1/liff/gift_campaign_customers/my_available/${id}`,
    true,
    null,
    params,
  );
  const data = swr.data?.gift_campaign_customer
    ? decorate(swr.data?.gift_campaign_customer, "giftCampaignCustomer")
    : {};

  return {
    ...swr,
    data,
  };
}

export function useMyGiftInfo(isReady = false, id, params = {}) {
  const swr = useCustomSWR(
    isReady && !!id,
    `/api/v1/liff/gift_campaign_customers/my_gifts/${id}`,
    true,
    null,
    params,
  );
  const data = swr.data?.gift_campaign_customer
    ? decorate(swr.data?.gift_campaign_customer, "giftCampaignCustomer")
    : {};

  return {
    ...swr,
    data,
  };
}
