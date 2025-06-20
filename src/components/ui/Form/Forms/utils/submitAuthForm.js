import { callApi } from "@lib/apis/public";

export const submitAuthForm = async (formData, type, login) => {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const response = await callApi(type, formData);

        if (response.status === 200 && response?.data?.status === true) {
          const userData = response.data.data;

          // ✅ Use the cleaner login() method from context
          if (type === 'code' && typeof login === 'function') {
            login({
              user: userData.user,
              role: userData.user.roles,
              token: userData.access_token,
            });
          }
        }

        resolve();
      } catch (error) {
        console.error("Errors: " + error.toString());
        reject(error);
      }
    }, 1000); // Simulate delay
  });
};
