import { Lead } from "./lead.model.js";

export const createLead = (data) => {
  return Lead.create(data);
};

export const updateLead = (id, data) => {
  return Lead.findByIdAndUpdate(id, data, { new: true });
};

export const getLeadById = (id) => {
  return Lead.findById(id)
    .populate("stationId")
    .populate("inventoryId")
    .populate("pricingId")
    .populate("assignedTo", "name email role");
};

export const listLeads = async (filters, options) => {
  const query = {};

  if (filters.status) query.status = filters.status;
  if (filters.assignedTo) query.assignedTo = filters.assignedTo;

  const page = Number(options.page) || 1;
  const limit = Number(options.limit) || 10;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Lead.find(query)
      .populate("stationId inventoryId pricingId assignedTo")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Lead.countDocuments(query),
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
