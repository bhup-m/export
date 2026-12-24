import {
  useEffect,
  useState,
} from "react";

import { Link } from "react-router-dom";

import {
  ClipboardList,
  Inbox,
  Phone,
  FileText,
  CheckCircle2,
  Archive,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";

import {
  useAdminAuth,
} from "../../context/adminAuthContext";

import AdminEnquiryTable from "../../components/admin/AdminEnquiryTable";

const metricDefinitions = [
  {
    key: "totalEnquiries",
    label: "Total enquiries",
    icon: ClipboardList,
  },
  {
    key: "newEnquiries",
    label: "New enquiries",
    icon: Inbox,
  },
  {
    key: "contactedEnquiries",
    label: "Contacted",
    icon: Phone,
  },
  {
    key: "quotedEnquiries",
    label: "Quoted",
    icon: FileText,
  },
  {
    key: "convertedEnquiries",
    label: "Converted",
    icon: CheckCircle2,
  },
  {
    key: "closedEnquiries",
    label: "Closed",
    icon: Archive,
  },
];

export default function AdminHomePage() {
  const { request, admin } = useAdminAuth();

  const [revision, setRevision] = useState(0);

  const [state, setState] = useState({
    loading: true,
    error: "",
    statistics: {},
    enquiries: [],
  });

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      request("/admin/dashboard", {
        signal: controller.signal,
      }),
      request("/admin/enquiries", {
        signal: controller.signal,
      }),
    ])
      .then(([dashboard, enquiries]) => {
        if (controller.signal.aborted) return;

        setState({
          loading: false,
          error: "",
          statistics: dashboard.data || {},
          enquiries: Array.isArray(enquiries.data)
            ? enquiries.data.slice(0, 5)
            : [],
        });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setState({
          loading: false,
          error: error.message,
          statistics: {},
          enquiries: [],
        });
      });

    return () => controller.abort();
  }, [request, revision]);

  const refresh = () => {
    setState((previous) => ({
      ...previous,
      loading: true,
      error: "",
    }));

    setRevision((previous) => previous + 1);
  };

  const metrics = metricDefinitions.filter(
    ({ key }) =>
      typeof state.statistics[key] === "number"
  );

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <h1>Dashboard</h1>

          <p>Welcome back, {admin?.fullName}.</p>
        </div>

        <button
          className="admin-secondary-button"
          type="button"
          onClick={refresh}
          disabled={state.loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {state.loading ? (
        <div className="admin-empty-state">
          Loading dashboard...
        </div>
      ) : state.error ? (
        <div className="admin-error" role="alert">
          {state.error}
        </div>
      ) : (
        <>
          <div className="admin-metrics-grid">
            {metrics.map(
              ({ key, label, icon: Icon }) => (
                <article
                  className="admin-metric-card"
                  key={key}
                >
                  <div className="admin-metric-icon">
                    <Icon size={22} />
                  </div>

                  <p>{label}</p>

                  <strong>
                    {state.statistics[key].toLocaleString(
                      "en-IN"
                    )}
                  </strong>
                </article>
              )
            )}
          </div>

          <section className="admin-panel">
            <div className="admin-panel-heading">
              <h2>Buyer enquiries</h2>

              <Link
                className="admin-text-link"
                to="/admin/enquiries"
              >
                View all enquiries
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <AdminEnquiryTable
              enquiries={state.enquiries}
            />
          </section>
        </>
      )}
    </>
  );
}