import React from "react";
import Desktop from "./components/Desktop";
import Shelf from "./components/Shelf";

const App = () => {
  const [autoHideShelf, setAutoHideShelf] = React.useState(false);
  const [shelfPosition, setShelfPosition] = React.useState("bottom");
  const toggleAutoHideShelf = () => setAutoHideShelf((enabled) => !enabled);

  return (
    <div className="app">
      <Desktop
        autoHideShelf={autoHideShelf}
        onToggleAutoHideShelf={toggleAutoHideShelf}
        shelfPosition={shelfPosition}
        onShelfPositionChange={setShelfPosition}
      />
      <Shelf
        autoHideShelf={autoHideShelf}
        onToggleAutoHideShelf={toggleAutoHideShelf}
        shelfPosition={shelfPosition}
        onShelfPositionChange={setShelfPosition}
      />
    </div>
  );
};

export default App;