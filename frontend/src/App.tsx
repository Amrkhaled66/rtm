import "./App.css";
import Router from "./Router";
import { ReactQueryProvider } from "src/config/reactQuery";
import { AlertProvider } from "./context/AlertProvider";
import AuthProvider from "./context/auth.context";
function App() {
  return (
    <>
      <AuthProvider>
        <ReactQueryProvider>
          <AlertProvider>
            <Router />
          </AlertProvider>
        </ReactQueryProvider>
      </AuthProvider>
    </>
  );
}

export default App;
