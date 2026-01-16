import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API } from "../api";

export default function LeadDetails() {
  const { id } = useParams();
  const [lead, setLead] = useState(null);

  useEffect(() => {
    API.get(`/leads/${id}`).then(res => setLead(res.data));
  }, [id]);

  if (!lead) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{lead.name}</h2>
      <hr />
      <p><b>Email:</b> {lead.email}</p>
      <p><b>Phone:</b> {lead.phone}</p>
      <p><b>Company:</b> {lead.company}</p>
      <p><b>Stage:</b> {lead.stage}</p>
      <p><b>Source:</b> {lead.source}</p>
      <p><b>Created At:</b> {new Date(lead.createdAt).toLocaleString()}</p>
    </div>
  );
}
