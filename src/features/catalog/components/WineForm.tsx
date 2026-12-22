import { createWineAction } from "../actions";

export function WineForm() {
  return (
    <form action={createWineAction} data-testid="wine-form">
      <label>
        Nom
        <input name="name" required data-testid="wine-name" />
      </label>
      <label>
        Prix (€)
        <input name="price" inputMode="decimal" required data-testid="wine-price" />
      </label>
      <label>
        Stock
        <input
          name="stock"
          type="number"
          min={0}
          step={1}
          required
          data-testid="wine-stock"
        />
      </label>
      <button type="submit">Ajouter le vin</button>
    </form>
  );
}
