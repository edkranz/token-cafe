# Issue #3 — Drink customization (size & milk)

## Summary
Adds size (S/M/L) and milk-type (Full cream / Oat / Almond / Soy) selectors to the order form, surfaces the selections and adjusted price on the confirmation page.

Closes #3.

## Acceptance criteria
- [x] Size selector with Small, Medium, Large options on the order form
- [x] Milk type dropdown with Full cream, Oat, Almond, Soy options
- [x] Price adjusts based on size (+$0 S, +$1 M, +$1.50 L)
- [x] Selected customizations appear on the confirmation page
- [x] Sensible defaults (Medium, Full cream)

## Files changed
- `src/components/OrderForm.tsx` — two new form inputs, dynamic total, two new URL params on submit.
- `src/app/confirmation/page.tsx` — reads `size` and `milk` from the query string and renders them.

No changes to `src/data/drinks.ts`; size surcharges live alongside the form as a local constant table.

## Implementation detail

### OrderForm
Two local constant tables define the option sets and surcharges:

```ts
const SIZE_OPTIONS = [
  { value: "S", label: "Small", surcharge: 0 },
  { value: "M", label: "Medium", surcharge: 1 },
  { value: "L", label: "Large", surcharge: 1.5 },
] as const;

const MILK_OPTIONS = ["Full cream", "Oat", "Almond", "Soy"] as const;
```

State defaults to `"M"` and `"Full cream"`. `totalPrice` is computed synchronously from the selected drink + the active size's surcharge and rendered live in an amber summary block once a drink is chosen.

- **Size** renders as a three-column button group. Active state uses `bg-amber-800 text-white`; inactive buttons show the surcharge in subdued text.
- **Milk** renders as a styled `<select>`, matching the existing drink dropdown.

On submit, URL params now include `size` (label form, e.g. `"Small"`), `milk`, and the surcharge-adjusted `price`.

### Confirmation page
Reads `size` and `milk` from `useSearchParams()`. When either is present, a muted sub-line appears under the "Thanks, …" sentence: `Size Small · Oat milk`. The `price` param already reflects the surcharge, so the total block needed no math changes.

## Design choices & non-goals
- **Pricing rules live in the form component, not `drinks.ts`.** The issue calls size a "customization"; treating surcharges as drink-intrinsic would have meant restructuring the drink schema. Accepted tradeoff: the confirmation page trusts the price on the URL rather than recomputing it. Revisit if persistence or payments land.
- **Labels travel on the URL, not stable codes.** Simpler today; renaming a milk option later would invalidate old confirmation links. Acceptable given no links are stored.
- **No validation library.** Controlled defaults + HTML `required` on existing inputs are sufficient; both new fields always have a value.
- **Size buttons are `<button type="button">`, not a real `role="radiogroup"`.** Keyboard users tab through three buttons rather than arrow-keying a radio. Known gap; acceptable for this scope.

## Verification
1. `npm run dev`, open `/order`.
2. Default selections: Medium size, Full cream milk.
3. Pick Latte ($5.50): live total reads $6.50 at M, $5.50 at S, $7.00 at L.
4. Submit → confirmation card shows name, drink, `Size <…> · <milk> milk`, and the adjusted total.
5. Round-trip each of the four milk options and three sizes.
6. `npm run build` passes (TypeScript typecheck clean).
