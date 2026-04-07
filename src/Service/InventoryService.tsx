
import axiosInstance from "../Interceptor/AxiosInterceptor";
import { DEMO_MODE } from "../Utility/demoMode";

let demoStocks: any[] = [
    {
        id: 1,
        medicineId: 1,
        medicineName: "Paracetamol",
        batchNo: "B001",
        quantity: 100,
        expiryDate: "2026-12-31"
    }
];

const addStock = async (data: any) => {
    if (DEMO_MODE) {
        const newStock = {
            id: Date.now(),
            ...data
        };
        demoStocks = [newStock, ...demoStocks];
        return Promise.resolve({ message: "Stock added successfully" });
    }

    return axiosInstance.post('/pharmacy/inventory/add', data)
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; });
};

const updateStock = async (data: any) => {
    if (DEMO_MODE) {
        demoStocks = demoStocks.map((s) =>
            s.id === data.id ? { ...s, ...data } : s
        );
        return Promise.resolve({ message: "Stock updated successfully" });
    }

    return axiosInstance.put('/pharmacy/inventory/update', data)
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; });
};

const getAllStocks = async () => {
    if (DEMO_MODE) {
        return Promise.resolve(demoStocks);
    }

    return axiosInstance.get('/pharmacy/inventory/getAll')
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; });
};

const getStock = async (id: any) => {
    if (DEMO_MODE) {
        const stock = demoStocks.find((s) => s.id == id);
        return Promise.resolve(stock);
    }

    return axiosInstance.get('/pharmacy/inventory/get/' + id)
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; });
};

export { addStock, updateStock, getAllStocks, getStock };