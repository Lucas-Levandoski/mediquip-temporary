"use client";

import { useState } from "react";
import { Alert, Button, Dialog, Input, Select } from "@/components/ui";

const depots = [
  { value: "rotherham", label: "Rotherham" },
  { value: "woodford", label: "Woodford" },
];

/** Exemplos interativos de Dialog para a vitrine. */
export function DialogDemo() {
  const [which, setWhich] = useState<null | "info" | "form" | "danger">(null);
  const close = () => setWhich(null);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button onClick={() => setWhich("info")}>Abrir diálogo</Button>
      <Button variant="secondary" onClick={() => setWhich("form")}>
        Diálogo com formulário
      </Button>
      <Button variant="danger" onClick={() => setWhich("danger")}>
        Confirmação destrutiva
      </Button>

      <Dialog
        open={which === "info"}
        onClose={close}
        title="Accept routes"
        description="2 routes and 6 activities will be written to the intermediate database for Medequip to apply."
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button withChevron onClick={close}>
              Accept and send
            </Button>
          </>
        }
      >
        <Alert tone="brand" title="2 unallocated jobs">
          They are not sent and are left for action in Medequip Way.
        </Alert>
      </Dialog>

      <Dialog
        open={which === "form"}
        onClose={close}
        title="Get jobs"
        description="Load the jobs for the next day from Medequip Way."
        footer={
          <>
            <Button variant="ghost" onClick={close}>
              Cancel
            </Button>
            <Button onClick={close}>Get jobs</Button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Depot" options={depots} defaultValue="rotherham" />
          <Input label="Date" defaultValue="06/11/2026" />
        </div>
      </Dialog>

      <Dialog
        open={which === "danger"}
        onClose={close}
        size="sm"
        accent
        title="Discard routes?"
        description="The optimised routes will be lost and you will need to submit the jobs again."
        footer={
          <>
            <Button variant="secondary" onClick={close}>
              Keep routes
            </Button>
            <Button variant="danger" onClick={close}>
              Discard
            </Button>
          </>
        }
      />
    </div>
  );
}
