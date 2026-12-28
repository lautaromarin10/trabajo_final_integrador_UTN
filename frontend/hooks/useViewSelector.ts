import { useState } from "react";
import type { View } from "@/components/globals/ViewSelector";

const DEFAULT_VIEW: View = "grid";

const useViewSelector = () => {
  const [view, setView] = useState<View>(DEFAULT_VIEW);

  return {
    view,
    setView,
  };
};

export default useViewSelector;
