import Portfolio from "./pages/Portfolio";
import { Analytics } from "@vercel/analytics/react";

const App = () => {
  return (
    <div className="relative">
      <Portfolio />
      <Analytics />
    </div>
  );
};

export default App;
