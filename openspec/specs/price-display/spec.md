# Price Display

## Purpose
How prices are shown: currency symbols, discontinued launch prices and the cheapest-price highlight.
## Requirements
### Requirement: Prices never display with a mismatched currency symbol

The system SHALL NOT render a USD price value with a non-USD currency symbol or with a bare `$` that could read as the selected currency's dollar, and SHALL NOT show a US price in the price row of an item that has no price in the selected currency (owner, 2026-12-12: it would sit in the same row as another item's local price). When the item has no price for the selected currency, the system SHALL show a blank that names the currency ("No A$ price published") with the US figure as a small reference line underneath ("US$1,199 in the US"), or, if no price exists at all, the text "Price unavailable". This rule applies to the slot price display, the discontinued launch price, and the comparison-table price row, for cameras and lenses alike.

#### Scenario: Lens missing the selected-currency price

- **WHEN** a lens has `prices.USD = 1199` and `prices.AUD = null` and the selected currency is AUD
- **THEN** the slot reads "No A$ price published" with "US$1,199 in the US" under it, not `A$1,199` and not a bare US price

#### Scenario: Item has the selected-currency price

- **WHEN** an item has a non-null price for the selected currency
- **THEN** the slot and table display that value with the matching currency symbol

#### Scenario: Item has no price in any currency

- **WHEN** an item has no USD price and no selected-currency price
- **THEN** the display reads "Price unavailable"

#### Scenario: Comparison-table price row uses the same blank

- **WHEN** a lens missing the selected-currency price is shown in the comparison table
- **THEN** the table price cell shows "No A$ price published" with "US$1,199 in the US" under it, never a foreign symbol on the US number

#### Scenario: Discontinued launch price with no local figure

- **WHEN** a discontinued item has only a USD launch price and the selected currency is not USD
- **THEN** the slot shows "Discontinued" and `Launch: No A$ price published` with "US$1,299 in the US" after it

### Requirement: Price is labeled as RRP

The system SHALL display an "RRP" label to the left of each item's price in the slot display, and the comparison-table price field SHALL be labeled "RRP (list price)", so users understand the figure is a manufacturer list price that may differ from the live Buy-link price.

#### Scenario: Slot price shows RRP label

- **WHEN** a slot renders an item's price
- **THEN** an "RRP" label appears to the left of the price value

#### Scenario: Comparison table price row label

- **WHEN** the comparison table renders the price row
- **THEN** the row is labeled "RRP (list price)"

### Requirement: Disclaimer describes list pricing accurately

The footer disclaimer SHALL describe the displayed prices as approximate manufacturer list prices (RRP) that may differ from live retail prices, and SHALL direct users to the Buy link for current pricing. It SHALL NOT describe the prices as "launch prices".

#### Scenario: Footer disclaimer wording

- **WHEN** the page footer is rendered
- **THEN** the disclaimer refers to RRP / list pricing and points to the Buy link for live prices, and does not say "launch prices"

### Requirement: The cheapest-price highlight compares like with like

The comparison table SHALL highlight the lowest price only when every selected item has a price in the selected currency. A missing local price means the price isn't published in that currency, not that it is higher, and the US reference line is not comparable with a local price.

#### Scenario: One selected lens has no local price

- **WHEN** two lenses are compared in AUD, one with `prices.AUD = 999` and the other with `prices.AUD = null` and a USD price
- **THEN** neither price cell is highlighted as the winner

#### Scenario: Every selected item has a local price

- **WHEN** every selected item has a price in the selected currency
- **THEN** the lowest one is highlighted as before

### Requirement: A pre-release item with no price says the price is not announced

When a selected item has `preRelease: true` and no price in either the active currency or USD, its price cell SHALL read "Price not announced", not "Price unavailable", so a reader can tell a product that has no price yet from one we couldn't source.

#### Scenario: Announced lens without a price

- **WHEN** a lens with `preRelease: true` and all-null prices is selected
- **THEN** its price cell reads "Price not announced"

#### Scenario: Pre-release lens with an announced USD price

- **WHEN** a lens with `preRelease: true` and a USD price is shown in AUD
- **THEN** its price cell shows "No A$ price published" with the US price under it, as for any item without a local price

