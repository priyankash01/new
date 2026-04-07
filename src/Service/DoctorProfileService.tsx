import axiosInstance from "../Interceptor/AxiosInterceptor";
import {
  DEMO_MODE,
  demoDoctorProfile,
  demoDoctors,
} from "../Utility/demoMode";

const getDoctor = async (id: any) => {
  if (DEMO_MODE) {
    return Promise.resolve(demoDoctorProfile);
  }

  return axiosInstance.get('/profile/doctor/get/' + id)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const updateDoctor = async (doctor: any) => {
  if (DEMO_MODE) {
    return Promise.resolve({ message: "Doctor updated." });
  }

  return axiosInstance.put('/profile/doctor/update', doctor)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getDoctorDropdown = async () => {
  if (DEMO_MODE) {
    return Promise.resolve(
      demoDoctors
        .filter((d: any) => d?.id !== undefined && d?.id !== null && d?.name)
        .map((d: any) => ({
          label: d.name,
          value: String(d.id),
        }))
    );
  }

  return axiosInstance.get('/profile/doctor/dropdowns')
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getAllDoctors = async () => {
  if (DEMO_MODE) {
    return Promise.resolve(demoDoctors);
  }

  return axiosInstance.get('/profile/doctor/getAll')
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

export { getDoctor, updateDoctor, getDoctorDropdown, getAllDoctors };