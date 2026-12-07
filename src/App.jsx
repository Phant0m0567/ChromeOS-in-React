import React from "react";
import Desktop from "./components/Desktop";
import Shelf from "./components/Shelf";

const App = () => {
  const [autoHideShelf, setAutoHideShelf] = React.useState(false);
  const toggleAutoHideShelf = () => setAutoHideShelf((enabled) => !enabled);

  return (
    <div className="app">
      <Desktop
        autoHideShelf={autoHideShelf}
        onToggleAutoHideShelf={toggleAutoHideShelf}
      />
      <Shelf
        autoHideShelf={autoHideShelf}
        onToggleAutoHideShelf={toggleAutoHideShelf}
      />
    </div>
  );
};

export default App;