import axiosInstance from "../Interceptor/AxiosInterceptor";
import { DEMO_MODE } from "../Utility/demoMode";

const uploadMedia = async (file: any) => {
  if (DEMO_MODE) {
    return Promise.resolve({ id: Date.now(), url: "demo-file-url" });
  }

  const formData = new FormData();
  formData.append("file", file);

  return axiosInstance.post("/media/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  })
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

export { uploadMedia };