import axios from "axios";

const baseApiUrl = import.meta.env.VITE_BASE_API_URL;
const partnerKey = import.meta.env.VITE_PARTNER_KEY;

export const callApi = async (auth, type, formData = null) => {
  let apiUrl = "";
  let method = "get";

  switch (type) {
    case "tokenVerify":
      apiUrl = "/users/verify";
      break;
    default:
      return false;
  }

  return await axios({
    method,
    baseURL: baseApiUrl,
    url: apiUrl,
    headers: {
      "X-Requested-Key": partnerKey,
      Authorization: `Bearer ${auth.token}`,
    },
    data: formData,
  });
};
