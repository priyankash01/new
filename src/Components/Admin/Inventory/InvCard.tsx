import { IconMedicineSyrup, IconPill, IconPills, IconStack2, IconVaccine } from "@tabler/icons-react";

const InvCard = ({
  id,
  medicineId,
  quantity,
  initialQuantity,
  status,
  batchNo,
  expiryDate,
  medicineMap,
  onEdit
}: any) => {

  // 🔥 SAFE DATE FORMAT (error-proof)
  const formattedDate = expiryDate
    ? new Date(expiryDate).toLocaleDateString()
    : "";

  return (
    <div
      onClick={onEdit}
      className="border p-4 flex flex-col gap-2 hover:bg-primary-50 transition duration-300 ease-in-out rounded-xl hover:shadow-[0_0_5px_1px_blue] !shadow-primary-500 cursor-pointer space-y-2"
    >

      {/* Medicine */}
      <div className="flex text-xs items-center gap-2">
        <IconPill className="text-primary-700 bg-primary-100 p-1 rounded-full" size={24} />
        <div>
          {medicineMap[medicineId]?.name}
          <span className="text-gray-500">
            {" "}({medicineMap[medicineId]?.manufacturer})
          </span>
        </div>
      </div>

      {/* Batch */}
      <div className="flex text-xs items-center gap-2">
        <IconPills className="text-primary-700 bg-primary-100 p-1 rounded-full" size={24} />
        <div>{batchNo}</div>
      </div>

      {/* Expiry Date */}
      <div className="flex text-xs items-center gap-2">
        <IconVaccine className="text-primary-700 bg-primary-100 p-1 rounded-full" size={24} />
        <div>{formattedDate}</div>
      </div>

      {/* Stock */}
      <div className="flex text-xs items-center gap-2">
        <IconStack2 className="text-primary-700 bg-primary-100 p-1 rounded-full" size={24} />
        <div>Stock: {quantity}</div>
      </div>

      {/* Status */}
      <div className="flex text-xs items-center gap-2">
        <IconMedicineSyrup className="text-primary-700 bg-primary-100 p-1 rounded-full" size={24} />
        <div>{status}</div>
      </div>

    </div>
  );
};

export default InvCard;