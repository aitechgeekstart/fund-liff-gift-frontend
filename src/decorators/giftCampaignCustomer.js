import { find } from "lodash";
const giftCampaignCustomer = {
  isDigitalType: function () {
    return this.digital_enabled || true;
  },
  isPhysicalType: function () {
    return this.physical_enabled || true;
  },
  isDigitalInStock: function () {
    const data = find(this.campaign.fulfillment_types, ["type", "digital"]);
    return !!data ? data.in_stock : false;
  },
};

export default giftCampaignCustomer;
