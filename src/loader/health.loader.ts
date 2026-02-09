import type { LoaderFunction, LoaderFunctionArgs } from "react-router";
import { axiosInstance } from "../config/axios.config";

export const loadHealth: LoaderFunction = async (arg) => {
  const { request } = arg;

  console.log(request.url);
  const url = new URL(request.url);

  const limit = Number(url.searchParams.get("limit"));
  const page = Number(url.searchParams.get("page"));
  console.log("page", page);

  const res = await axiosInstance.get("/health-records", {
    params: {
      page: isNaN(page) ? 1 : +page || 1,
      limit: 3,
    },
  });

  return res.data.data;
};

export const loadHealthId: LoaderFunction = async (args) => {
  const param = args.params; // use in GetBtID
  const res = await axiosInstance.get(`/health-records/${param.id}`);
  return res.data.data;
};

export const loadHealthForquery = async (arg: LoaderFunctionArgs) => {
  const { request } = arg;

  console.log(request.url);
  const url = new URL(request.url);

  const limit = Number(url.searchParams.get("limit"));
  const page = Number(url.searchParams.get("page"));
  console.log("page", page);
  const res = await axiosInstance.get("/health-records", {
    params: {
      page: isNaN(page) || 1,
      limit: isNaN(limit) ? 2 : limit,
    },
  });

  return res.data;
};
