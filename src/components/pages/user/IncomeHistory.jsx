import TableComponent from "../../UI/TableComponent";

const columns = [
  { header: "Sno.", accessor: "id" },
  { header: "User", accessor: "user" },
  { header: "Income Type", accessor: "type" },
  { header: "Amount", accessor: "amount" }, 
  { header: "Status", accessor: "status" },
  { header: "Date", accessor: "date" },
];

const data = [
  {
    id: 1,
    user: "Harshita",
    type: "Referral Income",
    amount: 500,
    status: "Completed",
    date: "09 Apr 2026",
  },
  {
    id: 2,
    user: "Amit",
    type: "Level Income",
    amount: 300,
    status: "Pending",
    date: "08 Apr 2026",
  },
];

const IncomeHistory = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <TableComponent  
        title="Income History"
        columns={columns}
        data={data}
      />
    </div>
  );
};

export default IncomeHistory;