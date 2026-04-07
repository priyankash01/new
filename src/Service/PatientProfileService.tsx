import axiosInstance from "../Interceptor/AxiosInterceptor";
import {
  DEMO_MODE,
  demoPatientProfile,
  demoPatients,
} from "../Utility/demoMode";

const getPatient = async (id: any) => {
  if (DEMO_MODE) {
    return Promise.resolve(demoPatientProfile);
  }

  return axiosInstance.get('/profile/patient/get/' + id)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const updatePatient = async (patient: any) => {
  if (DEMO_MODE) {
    return Promise.resolve({ message: "Patient updated." });
  }

  return axiosInstance.put('/profile/patient/update', patient)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getAllPatients = async () => {
  if (DEMO_MODE) {
    return Promise.resolve(demoPatients);
  }

  return axiosInstance.get('/profile/patient/getAll')
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

export { getPatient, updatePatient, getAllPatients };