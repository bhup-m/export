import { Link } from "react-router-dom";

import { ArrowUpRight } from "lucide-react";

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

export default function AdminEnquiryTable({
  enquiries = [],
}) {
  if (enquiries.length === 0) {
    return (
      <div className="admin-empty-state">
        No enquiries found.
      </div>
    );
  }

  return (
    <div className="admin-table-wrapper">
      <table className="admin-data-table">
        <thead>
          <tr>
            <th>Reference</th>
            <th>Buyer</th>
            <th>Product</th>
            <th>Country</th>
            <th>Status</th>
            <th>Received</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {enquiries.map((enquiry) => (
            <tr
              key={
                enquiry.id || enquiry.enquiryId
              }
            >
              <td className="admin-reference">
                {enquiry.enquiryId}
              </td>

              <td>
                <strong>
                  {enquiry.companyName ||
                    enquiry.fullName ||
                    "—"}
                </strong>
              </td>

              <td>{enquiry.product || "—"}</td>

              <td>{enquiry.country || "—"}</td>

              <td>
                <span
                  className={`admin-status-badge ${
                    enquiry.status?.toLowerCase() || ""
                  }`}
                >
                  {enquiry.status || "Unknown"}
                </span>
              </td>

              <td>
                {formatDate(enquiry.createdAt)}
              </td>
              <td>
                <Link
                    to={`/admin/enquiries/${enquiry.id}`}
                    className="admin-text-link"
                >
                    View details
                    <ArrowUpRight size={15} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}