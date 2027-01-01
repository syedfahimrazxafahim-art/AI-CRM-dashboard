
import { useEffect, useState } from "react";
import { Search, Plus, Pencil, Trash2, X, Users } from "lucide-react";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
};

function Clients() {
  const [clients, setClients] = useState(() => {
    try {
      const savedClients = localStorage.getItem("crm_clients");
      return savedClients ? JSON.parse(savedClients) : [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem("crm_clients", JSON.stringify(clients));
  }, [clients]);

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setClients((prev) =>
        prev.map((client) =>
          client.id === editingId
            ? { ...client, ...formData }
            : client
        )
      );
    } else {
      const newClient = {
        ...formData,
        id: `CL-${Date.now()}`,
        createdAt: new Date().toLocaleDateString(),
      };

      setClients((prev) => [newClient, ...prev]);
    }

    closeForm();
  };

  const editClient = (client) => {
    setEditingId(client.id);

    setFormData({
      name: client.name,
      email: client.email,
      phone: client.phone,
      company: client.company,
    });

    setShowForm(true);
  };

  const deleteClient = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this client?"
    );

    if (confirmed) {
      setClients((prev) =>
        prev.filter((client) => client.id !== id)
      );
    }
  };

  const filteredClients = clients.filter((client) =>
    `${client.name} ${client.email} ${client.phone} ${client.company}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="mt-8 bg-[#151E30] border border-white/10 rounded-2xl p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h2 className="text-lg font-bold text-white">
            Clients Management
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Manage all your clients in one place
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#0B1120] border border-white/10 rounded-lg px-3 py-2">
            <Search size={16} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search clients..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent outline-none text-sm text-white w-36"
            />
          </div>

          <button
            onClick={() => {
              setEditingId(null);
              setFormData(emptyForm);
              setShowForm(true);
            }}
            className="flex items-center gap-2 text-sm bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg"
          >
            <Plus size={16} />
            Add Client
          </button>
        </div>
      </div>

      {/* Client Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 p-5 bg-[#0B1120] border border-white/10 rounded-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">
              {editingId ? "Edit Client" : "Add New Client"}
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
              placeholder="Client name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="bg-[#151E30] border border-white/10 rounded-lg p-3 text-white outline-none"
            />

            <input
              required
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="bg-[#151E30] border border-white/10 rounded-lg p-3 text-white outline-none"
            />

            <input
              placeholder="Phone number"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="bg-[#151E30] border border-white/10 rounded-lg p-3 text-white outline-none"
            />

            <input
              placeholder="Company name"
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              className="bg-[#151E30] border border-white/10 rounded-lg p-3 text-white outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-4 bg-purple-500 hover:bg-purple-600 text-white px-5 py-2 rounded-lg"
          >
            {editingId ? "Update Client" : "Save Client"}
          </button>
        </form>
      )}

      {/* Clients Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-gray-400 border-b border-white/10">
              <th className="py-4">CLIENT</th>
              <th>EMAIL</th>
              <th>PHONE</th>
              <th>COMPANY</th>
              <th>DATE ADDED</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {filteredClients.map((client) => (
              <tr
                key={client.id}
                className="border-b border-white/5 text-sm hover:bg-white/5 transition"
              >
                <td className="py-5 text-white font-medium">
                  {client.name}
                </td>

                <td className="text-gray-300">{client.email}</td>
                <td className="text-gray-300">{client.phone || "—"}</td>
                <td className="text-gray-300">{client.company || "—"}</td>
                <td className="text-gray-400">{client.createdAt}</td>

                <td>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => editClient(client)}
                      title="Edit client"
                      className="text-gray-400 hover:text-purple-400"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => deleteClient(client.id)}
                      title="Delete client"
                      className="text-gray-400 hover:text-red-400"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredClients.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-12">
                  <Users size={30} className="mx-auto text-gray-500 mb-3" />
                  <p className="text-gray-300">
                    {search ? "No clients found." : "No clients added yet."}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    Click Add Client to get started.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Client Count */}
      <p className="text-xs text-gray-500 mt-5">
        Total Clients: {clients.length}
      </p>
    </div>
  );
}

export default Clients;
