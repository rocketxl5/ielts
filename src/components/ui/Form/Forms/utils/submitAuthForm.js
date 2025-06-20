export const submitAuthForm = async (formData, type, login) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (type === 'code') {
                login({
                    token: 'mock-token',
                    user: { name: 'Max' },
                    role: 'student'
                });
            }

        resolve();
    }, 1000);
  });
};
