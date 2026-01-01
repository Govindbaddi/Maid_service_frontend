export const mockRegister = (userData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      localStorage.setItem("mockUser", JSON.stringify(userData));
      resolve({ message: "Registered successfully" });
    }, 800);
  });
};

export const mockLogin = ({ email, password }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = JSON.parse(localStorage.getItem("mockUser"));

      if (
        user &&
        user.email === email &&
        user.password === password
      ) {
        localStorage.setItem("token", "mock-jwt-token");

        localStorage.setItem(
          "user",
          JSON.stringify({
            name: user.name,
            email: user.email,
            mobile: user.mobile
          })
        );

        resolve({ token: "mock-jwt-token", user });
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 800);
  });
};
