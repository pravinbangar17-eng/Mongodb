import MapView from "./mapview.jsx";
import Sidebar from "./sidebar.jsx";
import { useEffect, useState } from "react";
import { optimizeRoute } from "./api.js";

function App() {
  const [eta, setEta] = useState(0);

  useEffect(() => {
    const fetchRoute = async () => {
      const data = await optimizeRoute("A", "D");
      setEta(data.cost);
    };
    fetchRoute();
  }, []);

  return (
    <div className="flex">
      <Sidebar eta={eta} />
      <div className="ml-80 w-full">
        <MapView />
      </div>
    </div>
  );
}

export default App;