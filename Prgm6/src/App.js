import React from "react";
import { Display_Inventory, AddInventory } from "./to_inventory";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <Display_Inventory />
      <hr />
      <AddInventory />
    </div>
  );
}

export default App;