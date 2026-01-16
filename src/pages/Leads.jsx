import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API } from "../api";

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 10;
  const [sort, setSort] = useState("desc");

  const [stats, setStats] = useState({
    total: 0,
    converted: 0,
    lost: 0,
    newLeads: 0,
  });

  useEffect(() => {
    fetchLeads();
  }, [search, page, sort]);

  const fetchLeads = async () => {
    const res = await API.get(
      `/leads?search=${search}&page=${page}&limit=${limit}&sort=${sort}`
    );

    const data = res.data.leads;

    setLeads(data);

    setStats({
      total: res.data.total,
      converted: data.filter((l) => l.stage === "Converted").length,
      lost: data.filter((l) => l.stage === "Lost").length,
      newLeads: data.filter((l) => l.stage === "New").length,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lead Dashboard</h1>

      {/* Analytics Cards */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
        <div style={{ padding: "10px", border: "1px solid #ddd", width: "200px" }}>
          <h3>Total Leads</h3>
          <p>{stats.total}</p>
        </div>

        <div style={{ padding: "10px", border: "1px solid #ddd", width: "200px" }}>
          <h3>Converted</h3>
          <p>{stats.converted}</p>
        </div>

        <div style={{ padding: "10px", border: "1px solid #ddd", width: "200px" }}>
          <h3>Lost</h3>
          <p>{stats.lost}</p>
        </div>

        <div style={{ padding: "10px", border: "1px solid #ddd", width: "200px" }}>
          <h3>New Leads</h3>
          <p>{stats.newLeads}</p>
        </div>
      </div>

      {/* Search & Sort */}
      <div style={{ marginBottom: "10px" }}>
        <input
          placeholder="Search leads..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table border="1" width="100%" style={{ marginTop: "10px" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Stage</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id}>
                <td>{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.stage}</td>
                <td>
                  <Link to={`/leads/${lead._id}`}>View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>Page {page}</span>

        <button onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}
