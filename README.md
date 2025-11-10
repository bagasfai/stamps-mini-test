# Full Stack Developer Mini Test

Submission for a mini full-stack style test consisting of two small Node.js programs.

## Contents

| File           | Purpose                                                                 |
| -------------- | ----------------------------------------------------------------------- |
| `task1.js`     | Number processing (reverse 1–100, remove primes, substitute multiples). |
| `task2.js`     | 5-day weather forecast (first reading per day) via OpenWeatherMap API.  |
| `screenshots/` | Output evidence for both tasks.                                         |

## Task 1: Number Processing

Rules implemented in `task1.js`:

1. Start with numbers 1 through 100.
2. Reverse the order (100 → 1).
3. Remove all prime numbers.
4. Replace:
   - Multiples of 15 with `FooBar`
   - Multiples of 3 (but not 15) with `Foo`
   - Multiples of 5 (but not 15) with `Bar`
5. Print the space-separated result.

Example snippet (logic excerpt):

```js
if (n % 15 === 0) return "FooBar";
if (n % 3 === 0) return "Foo";
if (n % 5 === 0) return "Bar";
```

Run it with:

```bash
node task1.js
```

## Task 2: Weather Forecast

`task2.js` fetches 5-day / 3-hour forecast data for Jakarta (CITY_ID `1642911`) and prints one temperature (Kelvin → Celsius) per day (first entry encountered).

Environment variables used:

| Name      | Description                  |
| --------- | ---------------------------- |
| `API_KEY` | Your OpenWeatherMap API key. |
| `CITY_ID` | City ID (Jakarta = 1642911). |

### Setup

1. Ensure Node.js 18+ (ESM + fetch) is installed. (The repo also includes `node-fetch` for compatibility.)
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```bash
API_KEY=YOUR_OPENWEATHERMAP_KEY
CITY_ID=1642911
```

### Run

```bash
node task2.js
```

Sample output format:

```text
Weather Forecast:
Mon 10 Nov 2025: 30.42°C
Tue 11 Nov 2025: 30.11°C
...
```

## Screenshots

Screenshots of both tasks are located in the `screenshots/` folder:

- `screenshots/task1-result.png`
- `screenshots/task2-result.png`

## Quick Reference

```bash
# Install
npm install

# Run number task
node task1.js

# Configure environment (via .env) then run weather task
node task2.js
```

## Notes

- Uses `dotenv` to load `.env` for Task 2.
- No build step; scripts run directly with Node.
- If you prefer inline env vars (zsh):
  ```bash
  API_KEY=YOUR_KEY CITY_ID=1642911 node task2.js
  ```

---

Feel free to reach out for clarifications or improvements.
