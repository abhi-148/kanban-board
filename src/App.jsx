import Board from "./components/Board";
import { Toaster } from "react-hot-toast";
import { useNetworkStatus } from "./hooks/useNetworkStatus";

function App() {
  useNetworkStatus();

  return (
    <>
      <Board />
      <Toaster position="top-center" />
    </>
  );
}

export default App;
