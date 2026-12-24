import {
  useEffect,
  useState,
} from "react";

import {
  Search,
  RefreshCw,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  useAdminAuth,
} from "../../context/adminAuthContext";

import AdminEnquiryTable from "../../components/admin/AdminEnquiryTable";

const statuses = [
  "NEW",
  "CONTACTED",
  "QUOTED",
  "CONVERTED",
  "CLOSED",
];

const initialFilters = {
  search: "",
  country: "",
  product: "",
  status: "",
  sort: "newest",
  page: 1,
  pageSize: 20,
};

export default function AdminEnquiriesPage() {
  const { request, admin } = useAdminAuth();

  const canExport =
    admin?.role === "SUPER_ADMIN";

  const [draft, setDraft] = useState({
    search: "",
    country: "",
    product: "",
  });

  const [filters, setFilters] =
    useState(initialFilters);

  const [revision, setRevision] = useState(0);

  const [exporting, setExporting] =
    useState(false);

  const [exportError, setExportError] =
    useState("");

  const [state, setState] = useState({
    loading: true,
    error: "",
    enquiries: [],
    pagination: {
      page: 1,
      pageSize: 20,
      total: 0,
      totalPages: 0,
    },
  });

  useEffect(() => {
    const controller =
      new AbortController();

    const params = new URLSearchParams({
      page: String(filters.page),
      page_size: String(filters.pageSize),
      sort: filters.sort,
    });

    [
      "search",
      "status",
      "country",
      "product",
    ].forEach((key) => {
      if (filters[key]) {
        params.set(key, filters[key]);
      }
    });

    request(
      `/admin/enquiries?${params.toString()}`,
      {
        signal: controller.signal,
      }
    )
      .then((response) => {
        if (controller.signal.aborted) return;

        setState({
          loading: false,
          error: "",
          enquiries: response.data || [],
          pagination: response.pagination,
        });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;

        setState((previous) => ({
          ...previous,
          loading: false,
          error: error.message,
        }));
      });

    return () => controller.abort();
  }, [request, filters, revision]);

  const markLoading = () => {
    setState((previous) => ({
      ...previous,
      loading: true,
      error: "",
    }));
  };

  const updateFilters = (updates) => {
    markLoading();

    setFilters((previous) => ({
      ...previous,
      ...updates,
    }));
  };

  const handleSearch = (event) => {
    event.preventDefault();

    updateFilters({
      search: draft.search.trim(),
      country: draft.country.trim(),
      product: draft.product.trim(),
      page: 1,
    });
  };

  const resetFilters = () => {
    setDraft({
      search: "",
      country: "",
      product: "",
    });

    updateFilters(initialFilters);
  };

  const refresh = () => {
    markLoading();

    setRevision((previous) => previous + 1);
  };

  const handleExport = async () => {
    if (!canExport || exporting) return;

    setExporting(true);
    setExportError("");

    try {
      const params = new URLSearchParams();

      if (filters.status) {
        params.set("status", filters.status);
      }

      const query = params.toString();

      const blob = await request(
        `/admin/enquiries/export${
          query ? `?${query}` : ""
        }`,
        {
          responseType: "blob",
        }
      );

      const url = URL.createObjectURL(blob);

      const anchor =
        document.createElement("a");

      anchor.href = url;
      anchor.download = "sharanga-enquiries.csv";

      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();

      setTimeout(
        () => URL.revokeObjectURL(url),
        1000
      );
    } catch (error) {
      setExportError(
        error.message || "CSV export failed."
      );
    } finally {
      setExporting(false);
    }
  };

  const { pagination } = state;

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <h1>Buyer enquiries</h1>
          <p>Manage customer requirements.</p>
        </div>

        <div className="admin-page-actions">
          <button
            type="button"
            className="admin-secondary-button"
            onClick={refresh}
            disabled={state.loading}
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          {canExport && (
            <button
              type="button"
              className="admin-primary-button"
              onClick={handleExport}
              disabled={exporting}
            >
              <Download size={18} />

              {exporting
                ? "Exporting..."
                : "Export CSV"}
            </button>
          )}
        </div>
      </div>

      {exportError && (
        <p role="alert" className="admin-error">
          {exportError}
        </p>
      )}

      {canExport && (
        <p className="admin-result-count">
          CSV export applies to the status filter only.
        </p>
      )}

      <section className="admin-panel">
        <form
          className="admin-filters"
          onSubmit={handleSearch}
        >
          <input
            className="admin-filter-input"
            type="search"
            aria-label="Search enquiries"
            placeholder="Search enquiries..."
            value={draft.search}
            onChange={(event) =>
              setDraft((previous) => ({
                ...previous,
                search: event.target.value,
              }))
            }
          />

          <input
            className="admin-filter-input"
            aria-label="Filter by country"
            placeholder="Country"
            value={draft.country}
            onChange={(event) =>
              setDraft((previous) => ({
                ...previous,
                country: event.target.value,
              }))
            }
          />

          <input
            className="admin-filter-input"
            aria-label="Filter by product"
            placeholder="Product"
            value={draft.product}
            onChange={(event) =>
              setDraft((previous) => ({
                ...previous,
                product: event.target.value,
              }))
            }
          />

          <button
            type="submit"
            className="admin-primary-button"
          >
            <Search size={18} />
            Search
          </button>

          <button
            type="button"
            className="admin-secondary-button"
            onClick={resetFilters}
          >
            Reset
          </button>
        </form>

        <div className="admin-filters">
          <select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(event) =>
              updateFilters({
                status: event.target.value,
                page: 1,
              })
            }
          >
            <option value="">
              All statuses
            </option>

            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort enquiries"
            value={filters.sort}
            onChange={(event) =>
              updateFilters({
                sort: event.target.value,
                page: 1,
              })
            }
          >
            <option value="newest">
              Newest first
            </option>

            <option value="oldest">
              Oldest first
            </option>
          </select>

          <select
            aria-label="Records per page"
            value={filters.pageSize}
            onChange={(event) =>
              updateFilters({
                pageSize: Number(event.target.value),
                page: 1,
              })
            }
          >
            {[10, 20, 50, 100].map((size) => (
              <option key={size} value={size}>
                {size} per page
              </option>
            ))}
          </select>
        </div>

        {state.loading ? (
          <div className="admin-empty-state">
            Loading enquiries...
          </div>
        ) : state.error ? (
          <p className="admin-error" role="alert">
            {state.error}
          </p>
        ) : (
          <>
            <p className="admin-result-count">
              Showing {state.enquiries.length} of{" "}
              {pagination.total} enquiries
            </p>

            <AdminEnquiryTable
              enquiries={state.enquiries}
            />

            {pagination.totalPages > 0 && (
              <div className="admin-pagination">
                <button
                  type="button"
                  className="admin-secondary-button"
                  disabled={pagination.page <= 1}
                  onClick={() =>
                    updateFilters({
                      page: pagination.page - 1,
                    })
                  }
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>

                <span>
                  Page {pagination.page} of{" "}
                  {pagination.totalPages}
                </span>

                <button
                  type="button"
                  className="admin-secondary-button"
                  disabled={
                    pagination.page >=
                    pagination.totalPages
                  }
                  onClick={() =>
                    updateFilters({
                      page: pagination.page + 1,
                    })
                  }
                >
                  Next
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}