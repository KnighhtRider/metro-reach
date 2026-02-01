import { Pricing } from "./pricing.model.js";

export const createPricing = (data) => {
  return Pricing.create(data);
};

export const updatePricing = (id, data) => {
  return Pricing.findByIdAndUpdate(id, data, { new: true });
};

export const getPricingByInventory = (inventoryId) => {
  return Pricing.find({ inventoryId, active: true }).sort({ duration: 1 });
};

export const listPricing = async (filters, options) => {
  const query = { active: true };

  if (filters.inventoryId) query.inventoryId = filters.inventoryId;
  if (filters.minPrice) query.basePrice = { $gte: Number(filters.minPrice) };
  if (filters.maxPrice)
    query.basePrice = {
      ...(query.basePrice || {}),
      $lte: Number(filters.maxPrice),
    };

  const page = Number(options.page) || 1;
  const limit = Number(options.limit) || 10;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Pricing.find(query)
      .populate("inventoryId")
      .skip(skip)
      .limit(limit)
      .sort({ basePrice: 1 }),
    Pricing.countDocuments(query),
  ]);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
    },
  };
};
