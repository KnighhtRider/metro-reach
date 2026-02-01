import * as stationService from "./station.service.js";
import { successResponse } from "../../utils/response.js";

export const create = async (req, res, next) => {
  try {
    const station = await stationService.createStation(req.body);
    successResponse(res, station, "Station created");
  } catch (error) {
    next(error);
  }
};

export const update = async (req, res, next) => {
  try {
    const station = await stationService.updateStation(
      req.params.id,
      req.body
    );
    successResponse(res, station, "Station updated");
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req, res, next) => {
  try {
    const station = await stationService.getStationById(req.params.id);
    successResponse(res, station);
  } catch (error) {
    next(error);
  }
};

export const list = async (req, res, next) => {
  try {
    const result = await stationService.listStations(req.query, req.query);
    successResponse(res, result);
  } catch (error) {
    next(error);
  }
};
