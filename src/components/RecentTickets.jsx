
import { useEffect, useState } from "react";
import { Search, Plus, Trash2, X, Pencil } from "lucide-react";

const initialTickets = [
  {
    id: "#TK-1001",
    customer: "Ahmed Khan",
    email: "ahmed@gmail.com",
    issue: "Payment failed",
    priority: "High",
    status: "Open",
  },
  {
    id: "#TK-1002",
    customer: "Sarah Ali",
    email: "sarah@gmail.com",
    issue: "Account access issue",
    priority: "Medium",
    status: "Pending",
  },
  {
    id: "#TK-1003",
    customer: "Usman Malik",
    email: "usman@gmail.com",
    issue: "Subscription renewal",
    priority: "Low",
    status: "Resolved",
  },
  {
    id: "#TK-1004",
    customer: "Fatima Noor",
    email: "fatima@gmail.com",
    issue: "Technical support",
    priority: "High",
    status: "Open",
  },
  {
    id: "#TK-1005",
    customer: "Ali Hassan",
    email: "ali@gmail.com",
    issue: "Invoice request",
    priority: "Medium",
    status: "Pending",
  },
];

const emptyForm = {
  customer: "",
  email: "",
  issue: "",
  priority: "Medium",
  status: "Open",
};

function RecentTickets() {
  const [tickets, setTickets] = useState(() => {
    try {
      const savedTickets = localStorage.getItem("crm_tickets");
      return savedTickets ? JSON.parse(savedTickets) : initialTickets;
    } catch {
      return initialTickets;
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem("crm_tickets", JSON.stringify(tickets));
  }, [tickets]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === editingId
            ? { ...ticket, ...formData }
            : ticket
        )
      );
    } else {
      const newTicket = {
        ...formData,
        id: `#TK-${Date.now()}`,
      };

      setTickets((prev) => [newTicket, ...prev]);
    }

    closeForm();
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (ticket) => {
    setEditingId(ticket.id);

    setFormData({
      customer: ticket.customer,
      email: ticket.email,
      issue: ticket.issue,
      priority: ticket.priority,
      status: ticket.status,
    });

    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const deleteTicket = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?"
    );

    if (confirmed) {
      setTickets((prev) =>
        prev.filter((ticket) => ticket.id !== id)
      );
    }
  };

  const filteredTickets = tickets.filter((ticket) =>
    `${ticket.id} ${ticket.customer} ${ticket.email} ${ticket.issue}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="mt-8 bg-[#151E30] border border-white/10 rounded-2xl p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-white">
            Recent Support Tickets
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Manage your customer requests
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#0B1120] border border-white/10 rounded-lg px-3 py-2">
            <Search size={16} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search tickets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none text-sm text-white w-36"
            />
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 text-sm bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg"
          >
            <Plus size={16} />
            Add Ticket
          </button>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 p-5 bg-[#0B1120] border border-white/10 rounded-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">
              {editingId ? "Edit Ticket" : "Add New Ticket"}
            </h3>

            <button
              type="button"
              onClick={closeForm}
              className="text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              required
              placeholder="Customer name"
              value={formData.customer}
              onChange={(e) =>
                setFormData({ ...formData, customer: e.target.value })
              }
              className="bg-[#151E30] border border-white/10 rounded-lg p-3 text-white outline-none"
            />

            <input
              required
              type="email"
              placeholder="Customer email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="bg-[#151E30] border border-white/10 rounded-lg p-3 text-white outline-none"
            />

            <input
              required
              placeholder="Issue"
              value={formData.issue}
              onChange={(e) =>
                setFormData({ ...formData, issue: e.target.value })
              }
              className="bg-[#151E30] border border-white/10 rounded-lg p-3 text-white outline-none"
            />

            <select
              value={formData.priority}
              onChange={(e) =>
                setFormData({ ...formData, priority: e.target.value })
              }
              className="bg-[#151E30] border border-white/10 rounded-lg p-3 text-white outline-none"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
              className="bg-[#151E30] border border-white/10 rounded-lg p-3 text-white outline-none"
            >
              <option>Open</option>
              <option>Pending</option>
              <option>Resolved</option>
            </select>
          </div>

          <button
            type="submit"
            className="mt-4 bg-purple-500 hover:bg-purple-600 text-white px-5 py-2 rounded-lg"
          >
            {editingId ? "Update Ticket" : "Save Ticket"}
          </button>
        </form>
      )}

      {/* Tickets Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-gray-400 border-b border-white/10">
              <th className="py-4">TICKET ID</th>
              <th>CUSTOMER</th>
              <th>ISSUE</th>
              <th>PRIORITY</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {filteredTickets.map((ticket) => (
              <tr
                key={ticket.id}
                className="border-b border-white/5 text-sm hover:bg-white/5 transition"
              >
                <td className="py-5 text-purple-400 font-medium">
                  {ticket.id}
                </td>

                <td>
                  <p className="text-white font-medium">
                    {ticket.customer}
                  </p>

                  <p className="text-xs text-gray-500 mt-1">
                    {ticket.email}
                  </p>
                </td>

                <td className="text-gray-300">
                  {ticket.issue}
                </td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      ticket.priority === "High"
                        ? "bg-red-500/10 text-red-400"
                        : ticket.priority === "Medium"
                        ? "bg-yellow-500/10 text-yellow-400"
                        : "bg-green-500/10 text-green-400"
                    }`}
                  >
                    {ticket.priority}
                  </span>
                </td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      ticket.status === "Open"
                        ? "bg-cyan-500/10 text-cyan-400"
                        : ticket.status === "Pending"
                        ? "bg-yellow-500/10 text-yellow-400"
                        : "bg-green-500/10 text-green-400"
                    }`}
                  >
                    {ticket.status}
                  </span>
                </td>

                <td>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => openEditForm(ticket)}
                      title="Edit ticket"
                      className="text-gray-400 hover:text-purple-400 transition"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => deleteTicket(ticket.id)}
                      title="Delete ticket"
                      className="text-gray-400 hover:text-red-400 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredTickets.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-gray-400 py-8">
                  No tickets found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentTickets;
