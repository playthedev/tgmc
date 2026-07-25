import type { SpecRow } from "@/lib/products";

const columns = ["Model", "Capacity", "Material", "Power", "Warranty"];

export default function SpecTable({ rows }: { rows: SpecRow[] }) {
  return (
    <div className="overflow-x-auto border border-rule">
      <table className="w-full min-w-[600px] border-collapse">
        <thead>
          <tr className="border-b border-rule-strong bg-paper-deep">
            {columns.map((h) => (
              <th
                key={h}
                scope="col"
                className="label-mono px-4 py-3.5 text-left font-normal text-grey"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.model}
              className={`transition-colors duration-300 hover:bg-paper-deep ${
                i !== rows.length - 1 ? "border-b border-rule" : ""
              }`}
            >
              <th
                scope="row"
                className="whitespace-nowrap px-4 py-4 text-left font-mono text-sm font-normal text-accent"
              >
                {row.model}
              </th>
              <td className="tnum whitespace-nowrap px-4 py-4 font-mono text-sm text-ink">
                {row.capacity}
              </td>
              <td className="px-4 py-4 text-sm text-ink">{row.material}</td>
              <td className="whitespace-nowrap px-4 py-4 text-sm text-ink">
                {row.power}
              </td>
              <td className="whitespace-nowrap px-4 py-4 text-sm text-ink">
                {row.warranty}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
