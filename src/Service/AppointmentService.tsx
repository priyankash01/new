
import axiosInstance from "../Interceptor/AxiosInterceptor";
import {
  DEMO_MODE,
  demoAppointments,
  demoMonthlyCounts,
  demoReasonCounts,
} from "../Utility/demoMode";

const scheduleAppointment = async (data: any) => {
  if (DEMO_MODE) {
    const newAppointment = {
      id: Date.now(),
      ...data,
      status: "SCHEDULED",
    };

    demoAppointments.unshift(newAppointment);

    return Promise.resolve({
      message: "Appointment scheduled successfully",
      data: newAppointment,
    });
  }

  return axiosInstance.post('/appointment/schedule', data)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const cancelAppointment = async (id: any) => {
  if (DEMO_MODE) {
    const appointment: any = demoAppointments.find((a: any) => a.id == id);
    if (appointment) {
      appointment.status = "CANCELLED";
    }
    return Promise.resolve({ message: "Appointment cancelled." });
  }

  return axiosInstance.put('/appointment/cancel/' + id)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getAppointment = async (id: any) => {
  if (DEMO_MODE) {
    const appointment = demoAppointments.find((a: any) => a.id == id);
    return Promise.resolve(appointment || demoAppointments[0]);
  }

  return axiosInstance.get('/appointment/get/' + id)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getAppointmentDetails = async (id: any) => {
  if (DEMO_MODE) {
    const appointment = demoAppointments.find((a: any) => a.id == id);
    return Promise.resolve(appointment || demoAppointments[0]);
  }

  return axiosInstance.get('/appointment/get/details/' + id)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getAppointmentsByPatient = async (patientId: any) => {
  if (DEMO_MODE) return Promise.resolve(demoAppointments);

  return axiosInstance.get('/appointment/getAllByPatient/' + patientId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getAppointmentsByDoctor = async (doctorId: any) => {
  if (DEMO_MODE) return Promise.resolve(demoAppointments);

  return axiosInstance.get('/appointment/getAllByDoctor/' + doctorId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const createAppointmentReport = (data: any) => {
  if (DEMO_MODE) return Promise.resolve({ message: "Report created." });

  return axiosInstance.post('/appointment/report/create', data)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const isReportExists = async (appointmentId: any) => {
  if (DEMO_MODE) return Promise.resolve(true);

  return axiosInstance.get('/appointment/report/isRecordExists/' + appointmentId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getReportsByPatientId = async (patientId: any) => {
  if (DEMO_MODE) return Promise.resolve([]);

  return axiosInstance.get('/appointment/report/getRecordsByPatientId/' + patientId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getPrescriptionsByPatientId = async (patientId: any) => {
  if (DEMO_MODE) return Promise.resolve([]);

  return axiosInstance.get('/appointment/report/getPrescriptionsByPatientId/' + patientId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getAllPrescriptions = async () => {
  if (DEMO_MODE) return Promise.resolve([]);

  return axiosInstance.get('/appointment/report/getAllPrescriptions')
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getMedicinesByPrescriptionId = async (prescriptionId: any) => {
  if (DEMO_MODE) return Promise.resolve([]);

  return axiosInstance.get('/appointment/report/getMedicinesByPrescriptionId/' + prescriptionId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const countAppointmentsByPatient = async (patientId: any) => {
  if (DEMO_MODE) return Promise.resolve(demoMonthlyCounts);

  return axiosInstance.get('/appointment/countByPatient/' + patientId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const countAppointmentsByDoctor = async (doctorId: any) => {
  if (DEMO_MODE) return Promise.resolve(demoMonthlyCounts);

  return axiosInstance.get('/appointment/countByDoctor/' + doctorId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const countAllAppointments = async () => {
  if (DEMO_MODE) return Promise.resolve(demoMonthlyCounts);

  return axiosInstance.get('/appointment/visitCount')
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const countReasonsByPatient = async (patientId: any) => {
  if (DEMO_MODE) return Promise.resolve(demoReasonCounts);

  return axiosInstance.get('/appointment/countReasonsByPatient/' + patientId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const countReasonsByDoctor = async (doctorId: any) => {
  if (DEMO_MODE) return Promise.resolve(demoReasonCounts);

  return axiosInstance.get('/appointment/countReasonsByDoctor/' + doctorId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const countAllReasons = async () => {
  if (DEMO_MODE) return Promise.resolve(demoReasonCounts);

  return axiosInstance.get('/appointment/countReasons')
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getMedicinesConsumedByPatient = async (patientId: any) => {
  if (DEMO_MODE) {
    return Promise.resolve([
      { id: 1, name: "Paracetamol", manufacturer: "ABC Pharma", dosage: "500mg", frequency: "Twice a day" },
      { id: 2, name: "Vitamin C", manufacturer: "HealthPlus", dosage: "250mg", frequency: "Once a day" },
    ]);
  }

  return axiosInstance.get('/appointment/getMedicinesByPatient/' + patientId)
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

const getTodaysAppointments = async () => {
  if (DEMO_MODE) return Promise.resolve(demoAppointments);

  return axiosInstance.get('/appointment/today')
    .then((response: any) => response.data)
    .catch((error: any) => { throw error; });
};

export {
  scheduleAppointment,
  cancelAppointment,
  getAppointment,
  getAppointmentDetails,
  getAppointmentsByPatient,
  getAppointmentsByDoctor,
  createAppointmentReport,
  isReportExists,
  getReportsByPatientId,
  getPrescriptionsByPatientId,
  getAllPrescriptions,
  getMedicinesByPrescriptionId,
  countAppointmentsByPatient,
  countAppointmentsByDoctor,
  countAllAppointments,
  countReasonsByPatient,
  countReasonsByDoctor,
  countAllReasons,
  getMedicinesConsumedByPatient,
  getTodaysAppointments
};