import { useEffect, useRef } from "react";
import { providers, statuses } from "../data/inventory";
import toast from "react-hot-toast";

export default function ResourceForm({ item, close, submit, busy }) {
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    for (const key of ["name", "region", "type"]) {
      fields[key] = fields[key].trim();
      if (!fields[key]) return toast.error("Enter a valid " + key);
    }
    fields.monthlyCost = Number(fields.monthlyCost);
    submit({ ...fields, id: item.id ?? crypto.randomUUID() });
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="form-title"
      onCancel={close}
      className="m-auto w-[92%] max-w-lg rounded-2xl p-6 backdrop:bg-slate-950/50"
    >
      <h2 id="form-title" className="text-xl font-bold">
        {item.id ? "Edit" : "Add"} resource
      </h2>
      <form onSubmit={handleSubmit} className="mt-5 grid gap-4 text-sm">
        {Object.entries({
          name: "Resource name",
          type: "Resource type",
          region: "Region",
        }).map(([key, label]) => (
          <label key={key}>
            {label}
            <input
              name={key}
              required
              pattern=".*\S.*"
              maxLength={80}
              defaultValue={item[key]}
              className="mt-1 w-full rounded-lg border border-slate-300 p-3"
            />
          </label>
        ))}
        <div className="grid grid-cols-2 gap-3">
          {Object.entries({ provider: providers, status: statuses }).map(
            ([key, options]) => (
              <label key={key} className="capitalize">
                {key}
                <select
                  name={key}
                  defaultValue={item[key]}
                  className="mt-1 w-full rounded-lg border border-slate-300 p-3"
                >
                  {options.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
            ),
          )}
        </div>
        <label>
          Monthly cost (USD)
          <input
            name="monthlyCost"
            type="number"
            min="0"
            max="99999999.99"
            step="0.01"
            required
            defaultValue={item.monthlyCost}
            className="mt-1 w-full rounded-lg border border-slate-300 p-3"
          />
        </label>
        <div className="flex justify-end gap-4">
          <button type="button" onClick={close}>
            Cancel
          </button>
          <button
            disabled={busy}
            className="rounded-lg bg-blue-600 px-5 py-3 text-white"
          >
            Save resource
          </button>
        </div>
      </form>
    </dialog>
  );
}
