import { find } from "lodash";

const giftCampaignCustomer = {
  isDigitalType: function () {
    const data = find(this.campaign.fulfillment_types, ["type", "digital"]);
    return !!data ? data.in_stock : false;
  },
  isPhysicalType: function () {
    const data = find(this.campaign.fulfillment_types, ["type", "physical"]);
    return !!data ? data.in_stock : false;
  },
};

export default giftCampaignCustomer;
