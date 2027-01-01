import AppRoutes from "./routes/AppRoutes";
import ScrollToTop from "./components/common/ScrollToTop";
import SEOManager from "./components/common/SEOManager";

import "./App.css";

function App() {
  return (
    <>
      <SEOManager />
      <ScrollToTop />
      <AppRoutes />
    </>
  );
}

export default App;