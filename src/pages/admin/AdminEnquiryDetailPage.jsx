import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  Save,
} from "lucide-react";

import {
  useAdminAuth,
} from "../../context/adminAuthContext";

const statuses = [
  "NEW",
  "CONTACTED",
  "QUOTED",
  "CONVERTED",
  "CLOSED",
];

function DetailField({ label, value }) {
  return (
    <div className="admin-detail-field">
      <span>{label}</span>
      <strong>{value ?? "—"}</strong>
    </div>
  );
}

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-IN");
}

export default function AdminEnquiryDetailPage() {
  const { id } = useParams();

  const { request } = useAdminAuth();

  const saveLock = useRef(false);

  const [enquiry, setEnquiry] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [saving, setSaving] = useState(false);

  const [selectedStatus, setSelectedStatus] =
    useState("");

  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    const controller =
      new AbortController();

    request(`/admin/enquiries/${id}`, {
      signal: controller.signal,
    })
      .then((response) => {
        if (controller.signal.aborted) return;

        setEnquiry(response.data);

        setSelectedStatus(response.data.status);

        setError("");

        setLoading(false);
      })
      .catch((apiError) => {
        if (controller.signal.aborted) return;

        setError(apiError.message);

        setLoading(false);
      });

    return () => controller.abort();
  }, [id, request]);

  const handleStatusUpdate = async (event) => {
    event.preventDefault();

    if (
      saveLock.current ||
      !enquiry ||
      selectedStatus === enquiry.status
    ) {
      return;
    }

    saveLock.current = true;

    setSaving(true);

    setFeedback({
      type: "",
      message: "",
    });

    try {
      const response = await request(
        `/admin/enquiries/${id}/status`,
        {
          method: "PATCH",
          body: {
            status: selectedStatus,
          },
        }
      );

      setEnquiry(response.data);

      setSelectedStatus(response.data.status);

      setFeedback({
        type: "success",
        message: "Enquiry status updated successfully.",
      });
    } catch (apiError) {
      setFeedback({
        type: "error",
        message: apiError.message,
      });
    } finally {
      saveLock.current = false;

      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-empty-state">
        Loading enquiry details...
      </div>
    );
  }

  if (error || !enquiry) {
    return (
      <>
        <Link
          className="admin-text-link"
          to="/admin/enquiries"
        >
          <ArrowLeft size={18} />
          Back to enquiries
        </Link>

        <p role="alert" className="admin-error">
          {error || "Enquiry not found."}
        </p>
      </>
    );
  }

  return (
    <>
      <Link
        to="/admin/enquiries"
        className="admin-text-link admin-back-to-list"
      >
        <ArrowLeft size={18} />
        Back to enquiries
      </Link>

      <header className="admin-page-heading">
        <div>
          <h1>{enquiry.enquiryId}</h1>
          <p>Buyer enquiry details</p>
        </div>

        <span
          className={`admin-status-badge ${
            enquiry.status.toLowerCase()
          }`}
        >
          {enquiry.status}
        </span>
      </header>

      <div className="admin-detail-grid">
        <section className="admin-panel">
          <h2>Buyer information</h2>

          <DetailField
            label="Full name"
            value={enquiry.fullName}
          />

          <DetailField
            label="Company"
            value={enquiry.companyName}
          />

          <DetailField
            label="Email"
            value={enquiry.email}
          />

          <DetailField
            label="Phone"
            value={enquiry.phone}
          />

          <DetailField
            label="Destination country"
            value={enquiry.country}
          />
        </section>

        <section className="admin-panel">
          <h2>Product requirements</h2>

          <DetailField
            label="Product"
            value={enquiry.product}
          />

          <DetailField
            label="Quantity"
            value={`${enquiry.quantity} ${enquiry.unit}`}
          />

          <DetailField
            label="Enquiry type"
            value={enquiry.enquiryType}
          />

          <DetailField
            label="Received"
            value={formatDate(enquiry.createdAt)}
          />

          <DetailField
            label="Last updated"
            value={formatDate(enquiry.updatedAt)}
          />
        </section>
      </div>

      <section className="admin-panel admin-detail-section">
        <h2>Buyer message</h2>

        <p className="admin-buyer-message">
          {enquiry.message ||
            "No additional message provided."}
        </p>
      </section>

      <section className="admin-panel admin-detail-section">
        <h2>Manage status</h2>

        <form
          className="admin-status-form"
          onSubmit={handleStatusUpdate}
        >
          <label htmlFor="enquiry-status">
            Enquiry status
          </label>

          <select
            id="enquiry-status"
            value={selectedStatus}
            onChange={(event) =>
              setSelectedStatus(event.target.value)
            }
            disabled={saving}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <button
            className="admin-primary-button"
            type="submit"
            disabled={
              saving ||
              selectedStatus === enquiry.status
            }
          >
            <Save size={18} />

            {saving ? "Saving..." : "Save status"}
          </button>
        </form>

        {feedback.message && (
          <p
            role="status"
            className={
              feedback.type === "success"
                ? "admin-success"
                : "admin-error"
            }
          >
            {feedback.message}
          </p>
        )}
      </section>
    </>
  );
}