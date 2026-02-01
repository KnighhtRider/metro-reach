import { Inventory } from "./inventory.model.js";

export const createInventory = (data) => {
  return Inventory.create(data);
};

export const updateInventory = (id, data) => {
  return Inventory.findByIdAndUpdate(id, data, { new: true });
};

export const getInventoryById = (id) => {
  return Inventory.findOne({ _id: id, active: true }).populate("stationId");
};

export const listInventory = async (filters, options) => {
  const query = { active: true };

  if (filters.format) query.format = filters.format;
  if (filters.pricingType) query.pricingType = filters.pricingType;
  if (filters.stationId) query.stationId = filters.stationId;

  const page = Number(options.page) || 1;
  const limit = Number(options.limit) || 10;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Inventory.find(query)
      .populate("stationId")
      .skip(skip)
      .limit(limit)
      .sort({ visibilityScore: -1 }),
    Inventory.countDocuments(query),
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
