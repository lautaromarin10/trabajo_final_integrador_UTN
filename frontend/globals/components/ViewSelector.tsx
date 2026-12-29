"use client";

import { Button } from "@globals/components/ui/button";
import { ButtonGroup } from "@globals/components/ui/button-group";
import { Grid, Table2 } from "lucide-react";

export type View = "grid" | "table";

interface ViewSelectorProps {
  view: View;
  onViewChange: (view: View) => void;
}

const ViewSelector = ({ view, onViewChange }: ViewSelectorProps) => {
  const isTableActive = view === "table";

  return (
    <ButtonGroup>
      <Button
        variant={isTableActive ? "default" : "secondary"}
        className="rounded-r-none"
        aria-pressed={isTableActive}
        onClick={() => onViewChange("table")}
      >
        <Table2 />
      </Button>
      <Button
        variant={!isTableActive ? "default" : "secondary"}
        className="rounded-l-none"
        aria-pressed={!isTableActive}
        onClick={() => onViewChange("grid")}
      >
        <Grid />
      </Button>
    </ButtonGroup>
  );
};

export default ViewSelector;
