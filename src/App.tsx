import { Outlet } from "@tanstack/react-router";

const App = () => (
  <div style={{ padding: 20 }}>
    <h1>Rick & Morty Characters</h1>
    <Outlet />
  </div>
);

export default App;
