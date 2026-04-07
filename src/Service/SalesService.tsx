
import axiosInstance from "../Interceptor/AxiosInterceptor";
import { DEMO_MODE } from "../Utility/demoMode";

let demoSales: any[] = [
    {
        id: 1,
        buyerName: "Rahul",
        contactNumber: "9876543210",
        totalAmount: 3500,
        saleItems: [
            {
                id: 11,
                medicineId: 1,
                medicineName: "Paracetamol",
                quantity: 7,
                unitPrice: 500
            }
        ]
    }
];

const AddSale = async (data: any) => {
    if (DEMO_MODE) {
        const newSale = {
            id: Date.now(),
            ...data
        };
        demoSales = [newSale, ...demoSales];
        return Promise.resolve({ message: "Medicine sold successfully" });
    }

    return axiosInstance.post('/pharmacy/sales/add', data)
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; });
};

const getAllSales = async () => {
    if (DEMO_MODE) {
        return Promise.resolve(demoSales);
    }

    return axiosInstance.get('/pharmacy/sales/getAll')
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; });
};

const getAllSaleItems = async (saleId: any) => {
    if (DEMO_MODE) {
        const sale = demoSales.find((s) => s.id == saleId);
        return Promise.resolve(sale?.saleItems || []);
    }

    return axiosInstance.get('/pharmacy/sales/getAllSaleItems/' + saleId)
        .then((response: any) => response.data)
        .catch((error: any) => { throw error; });
};

export { AddSale, getAllSales, getAllSaleItems };