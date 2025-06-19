import { callApi } from "@lib/apis/public";

export const submitAuthForm = async (form, type) => {
  // code here ....
  await callApi(type, form)
    .then((response) => {
      if (response.status === 200 && response?.data?.status === true) {
        const userData = response.data.data;
        localStorage.setItem(
          "auth",
          JSON.stringify({
            user: userData.user,
            role: userData.user.roles,
            token: userData.access_token,
          })
        );
      }
    })
    .catch((error) => {
      console.log("Errors: " + error.toString());
    });
};
