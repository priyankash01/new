import axiosInstance from "../Interceptor/AxiosInterceptor";
import {
  DEMO_MODE,
  createDemoToken,
  getDemoUserByRole,
} from "../Utility/demoMode";

const registerUser = async (user: any) => {
  if (DEMO_MODE) {
    return Promise.resolve({ message: "Account created." });
  }

  return axiosInstance.post('/user/register', user)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const loginUser = async (user: any) => {
  if (DEMO_MODE) {
    let role = "PATIENT";

    if (user.email?.toLowerCase().includes("admin")) role = "ADMIN";
    else if (user.email?.toLowerCase().includes("doctor")) role = "DOCTOR";

    const demoUser = getDemoUserByRole(role);
    const token = createDemoToken(demoUser);
    return Promise.resolve(token);
  }

  return axiosInstance.post('/user/login', user)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getUserProfile = async (id: any) => {
  if (DEMO_MODE) {
    return Promise.resolve("demo-avatar");
  }

  return axiosInstance.get('/user/getProfile/' + id)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getRegistrationCounts = async () => {
  if (DEMO_MODE) {
    return Promise.resolve([
      { month: "Jan", count: 12 },
      { month: "Feb", count: 18 },
      { month: "Mar", count: 10 },
      { month: "Apr", count: 22 },
    ]);
  }

  return axiosInstance.get('/user/getRegistrationCounts')
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

export { registerUser, loginUser, getUserProfile, getRegistrationCounts };