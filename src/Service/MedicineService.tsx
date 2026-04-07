
import axiosInstance from "../Interceptor/AxiosInterceptor";
import { DEMO_MODE } from "../Utility/demoMode";

let demoMedicines: any[] = [
    {
        id: 1,
        name: "Paracetamol",
        dosage: "500mg",
        stock: 50,
        category: "Antibiotic",
        type: "Tablet",
        manufacturer: "ABC Pharma",
        unitPrice: 500
    }
];

const AddMedicine = async (data: any) => {
    if (DEMO_MODE) {
        const newMedicine = {
            id: Date.now(),
            ...data
        };
        demoMedicines = [newMedicine, ...demoMedicines];
        return Promise.resolve({ message: "Medicine added successfully" });
    }

    return axiosInstance.post('/pharmacy/medicines/add', data)
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; })
}

const getMedicine = async (id: any) => {
    if (DEMO_MODE) {
        const med = demoMedicines.find((m) => m.id == id);
        return Promise.resolve(med);
    }

    return axiosInstance.get('/pharmacy/medicines/get/' + id)
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; })
}

const getAllMedicines = async () => {
    if (DEMO_MODE) {
        return Promise.resolve(demoMedicines);
    }

    return axiosInstance.get('/pharmacy/medicines/getAll')
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; })
}

const updateMedicine = async (data: any) => {
    if (DEMO_MODE) {
        demoMedicines = demoMedicines.map((m) =>
            m.id === data.id ? { ...m, ...data } : m
        );
        return Promise.resolve({ message: "Updated successfully" });
    }

    return axiosInstance.put('/pharmacy/medicines/update', data)
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; })
}

export { AddMedicine, getMedicine, getAllMedicines, updateMedicine };