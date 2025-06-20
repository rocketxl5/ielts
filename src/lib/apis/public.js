import axios from "axios";

const baseApiUrl = import.meta.env.VITE_BASE_API_URL;
const partnerKey = import.meta.env.VITE_PARTNER_KEY;

export const callApi = async (type, formData = null) => {
  let apiUrl = "";
  let method = "get";

  switch (type) {
    case "signin":
      method = "post";
      apiUrl = "/users/login";
      break;
    case "signup":
      method = "post";
      apiUrl = "/users/register";
      break;
    case "forgotPassword":
      method = "post";
      apiUrl = "/users/forgot-password";
      break;
    default:
      return false;
  }

  return await axios({
    method,
    baseURL: baseApiUrl,
    url: apiUrl,
    headers: { "X-Requested-Key": partnerKey },
    data: formData,
  });
};
