import axios from "axios";

export const optimizeRoute = async (start, end) => {
  const res = await axios.post("http://localhost:3001/api/optimize-route", {
    start,
    end,
  });
  return res.data;
};