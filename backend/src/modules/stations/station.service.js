import { Station } from "./station.model.js";

export const createStation = (data) => {
  return Station.create(data);
};

export const updateStation = (id, data) => {
  return Station.findByIdAndUpdate(id, data, { new: true });
};

export const getStationById = (id) => {
  return Station.findOne({ _id: id, active: true });
};

export const listStations = async (filters, options) => {
  const query = { active: true };

  if (filters.line) query.lines = filters.line;
  if (filters.audience) query.audiences = filters.audience;
  if (filters.isInterchange !== undefined)
    query.isInterchange = filters.isInterchange;

  const page = Number(options.page) || 1;
  const limit = Number(options.limit) || 10;
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Station.find(query).skip(skip).limit(limit).sort({ popularityScore: -1 }),
    Station.countDocuments(query),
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
