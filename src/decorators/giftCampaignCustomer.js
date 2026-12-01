import { find } from "lodash";

const giftCampaignCustomer = {
  isDigitalType: function () {
    const data = find(this.campaign.fulfillment_types, ["type", "digital"]);
    return data.in_stock;
  },
  isPhysicalType: function () {
    const data = find(this.campaign.fulfillment_types, ["type", "physical"]);
    return data.in_stock;
  },
};

export default giftCampaignCustomer;
