
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Globe2,
  MapPin,
  Users,
  Languages,
  Coins,
  Clock,
  Ruler,
  RefreshCw,
} from "lucide-react";

const API_URL = "https://api.restcountries.com/countries/v5";
const API_KEY = import.meta.env.VITE_REST_COUNTRIES_API_KEY;

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f7fb",
    color: "#17233d",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    background: "linear-gradient(120deg, #102a56, #1765a8)",
    color: "white",
    padding: "30px 6%",
  },
  container: {
    maxWidth: "1100px",
    margin: "auto",
    padding: "30px 20px",
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 17px",
    border: "none",
    borderRadius: "9px",
    background: "#1765a8",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  card: {
    background: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 4px 18px rgba(20,40,80,.07)",
    marginTop: "22px",
  },
  flag: {
    width: "100%",
    maxWidth: "380px",
    maxHeight: "230px",
    objectFit: "contain",
    background: "#f8fafc",
    borderRadius: "10px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "16px",
    marginTop: "25px",
  },
  infoBox: {
    background: "#f4f7fb",
    padding: "18px",
    borderRadius: "10px",
  },
  label: {
    color: "#68758a",
    fontSize: "13px",
    marginBottom: "7px",
  },
  value: {
    fontSize: "17px",
    fontWeight: "bold",
    overflowWrap: "anywhere",
  },
  error: {
    background: "#fff0f0",
    color: "#a52222",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "25px",
  },
};

function formatNumber(value) {
  if (value === null || value === undefined || value === "") {
    return "Not available";
  }

  return Number(value).toLocaleString("en-IN");
}

function getLanguages(languages) {
  if (!languages) return "Not available";

  if (Array.isArray(languages)) {
    return languages
      .map((item) =>
        typeof item === "string"
          ? item
          : item?.name || item?.name_english
      )
      .filter(Boolean)
      .join(", ") || "Not available";
  }

  if (typeof languages === "object") {
    return Object.values(languages)
      .map((item) =>
        typeof item === "string" ? item : item?.name
      )
      .filter(Boolean)
      .join(", ") || "Not available";
  }

  return "Not available";
}

function getCurrencies(currencies) {
  if (!currencies || typeof currencies !== "object") {
    return "Not available";
  }

  return Object.values(currencies)
    .map((currency) => {
      if (typeof currency === "string") return currency;

      const name = currency?.name || "";
      const symbol = currency?.symbol || "";

      return [name, symbol].filter(Boolean).join(" (") +
        (name && symbol ? ")" : "");
    })
    .filter(Boolean)
    .join(", ") || "Not available";
}

function getCapital(country) {
  const capitals = country.capitals;

  if (Array.isArray(capitals)) {
    return capitals
      .map((item) =>
        typeof item === "string" ? item : item?.name
      )
      .filter(Boolean)
      .join(", ") || "Not available";
  }

  if (typeof country.capital === "string") {
    return country.capital;
  }

  if (Array.isArray(country.capital)) {
    return country.capital.join(", ");
  }

  return "Not available";
}

function InfoCard({ icon, title, value }) {
  return (
    <div style={styles.infoBox}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "12px",
          color: "#1765a8",
        }}
      >
        {icon}
        <span style={styles.label}>{title}</span>
      </div>

      <div style={styles.value}>
        {value || "Not available"}
      </div>
    </div>
  );
}

export default function CountryDetails() {
  const { code } = useParams();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadCountry() {
      setLoading(true);
      setError("");
      setCountry(null);

      try {
        if (!API_KEY) {
          throw new Error(
            "API key is missing. Check your .env file."
          );
        }

        const response = await fetch(
          `${API_URL}?q=${encodeURIComponent(code)}&limit=100`,
          {
            headers: {
              Authorization: `Bearer ${API_KEY}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok || result.errors?.length) {
          throw new Error(
            result.errors?.[0]?.message ||
            `API request failed with status ${response.status}`
          );
        }

        const records = result.data?.objects;

        if (!Array.isArray(records)) {
          throw new Error(
            "Country information was not found in the API response."
          );
        }

        const selectedCountry = records.find((item) => {
          const alpha2 = item.codes?.alpha_2 || item.cca2;
          const alpha3 = item.codes?.alpha_3 || item.cca3;

          return (
            alpha2?.toLowerCase() === code.toLowerCase() ||
            alpha3?.toLowerCase() === code.toLowerCase()
          );
        });

        if (!selectedCountry) {
          throw new Error("Country not found.");
        }

        if (!cancelled) {
          setCountry(selectedCountry);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message || "Unable to load country information."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCountry();

    return () => {
      cancelled = true;
    };
  }, [code]);

  if (loading) {
    return (
      <div
        style={{
          ...styles.page,
          display: "grid",
          placeItems: "center",
          textAlign: "center",
        }}
      >
        <div>
          <RefreshCw
            size={35}
            color="#1765a8"
            style={{
              animation: "spin 1s linear infinite",
            }}
          />
          <h2>Loading country information...</h2>
        </div>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div style={styles.page}>
        <header style={styles.header}>
          <h1>Country Information</h1>
        </header>

        <main style={styles.container}>
          <button
            style={styles.button}
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={18} />
            Back to Countries
          </button>

          <div style={styles.error}>
            <h2>Unable to load country</h2>
            <p>{error || "Country information not available."}</p>
          </div>
        </main>
      </div>
    );
  }

  const name =
    country.names?.common ||
    country.name?.common ||
    country.name ||
    "Unknown Country";

  const officialName =
    country.names?.official ||
    country.name?.official ||
    "Not available";

  const code2 = country.codes?.alpha_2 || country.cca2 || "";

  const flag =
    country.flag?.url_svg ||
    country.flag?.url_png ||
    (code2
      ? `https://flagcdn.com/${code2.toLowerCase()}.svg`
      : "");

  const flagEmoji = country.flag?.emoji || "🌍";

  const area =
    country.area?.kilometers ??
    country.area?.km2 ??
    country.area ??
    null;

  const borders = Array.isArray(country.borders)
    ? country.borders.join(", ")
    : "None";

  const timezones = Array.isArray(country.timezones)
    ? country.timezones.join(", ")
    : "Not available";

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={{ maxWidth: "1100px", margin: "auto" }}>
          <h1 style={{ margin: 0 }}>Country Explorer</h1>
          <p>Explore complete country information</p>
        </div>
      </header>

      <main style={styles.container}>
        <button
          style={styles.button}
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={18} />
          Back to Countries
        </button>

        <section style={styles.card}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "30px",
              alignItems: "center",
            }}
          >
            <div style={{ flex: "1 1 300px" }}>
              {flag ? (
                <img
                  src={flag}
                  alt={`${name} flag`}
                  style={styles.flag}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div style={{ fontSize: "100px" }}>
                  {flagEmoji}
                </div>
              )}
            </div>

            <div style={{ flex: "2 1 350px" }}>
              <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
                {flagEmoji} {name}
              </h1>

              <h3 style={{ color: "#68758a", fontWeight: "normal" }}>
                {officialName}
              </h3>

              <p style={{ color: "#68758a" }}>
                Country Code: {code2 || "Not available"}
              </p>

              <p style={{ color: "#68758a" }}>
                Region: {country.region || "Not available"}
              </p>

              <p style={{ color: "#68758a" }}>
                Subregion: {country.subregion || "Not available"}
              </p>
            </div>
          </div>
        </section>

        <h2 style={{ marginTop: "35px" }}>
          General Information
        </h2>

        <section style={styles.grid}>
          <InfoCard
            icon={<MapPin size={20} />}
            title="Capital"
            value={getCapital(country)}
          />

          <InfoCard
            icon={<Users size={20} />}
            title="Population"
            value={formatNumber(country.population)}
          />

          <InfoCard
            icon={<Ruler size={20} />}
            title="Area"
            value={`${formatNumber(area)} km²`}
          />

          <InfoCard
            icon={<Globe2 size={20} />}
            title="Region"
            value={country.region}
          />

          <InfoCard
            icon={<Languages size={20} />}
            title="Languages"
            value={getLanguages(country.languages)}
          />

          <InfoCard
            icon={<Coins size={20} />}
            title="Currencies"
            value={getCurrencies(country.currencies)}
          />

          <InfoCard
            icon={<MapPin size={20} />}
            title="Border Countries"
            value={borders}
          />

          <InfoCard
            icon={<Clock size={20} />}
            title="Time Zones"
            value={timezones}
          />
        </section>

        <section style={styles.card}>
          <h2>About {name}</h2>

          <p style={{ color: "#68758a", lineHeight: 1.8 }}>
            {name} is a country in the {country.region || "unknown"} region.
            Its capital is {getCapital(country)}.
            It has a population of {formatNumber(country.population)}
            and covers an area of {formatNumber(area)} square kilometres.
          </p>
        </section>

        <div style={{ marginTop: "25px" }}>
          <button
            style={styles.button}
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={18} />
            Explore More Countries
          </button>
        </div>
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "25px",
          color: "#718096",
          fontSize: "13px",
        }}
      >
        Country Information Explorer | Full Stack Development Project
      </footer>
    </div>
  );
}
