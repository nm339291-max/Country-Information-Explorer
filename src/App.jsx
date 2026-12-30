import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Heart,
  Globe2,
  Users,
  MapPin,
  RefreshCw,
  X,
  GitCompareArrows,
  LogOut,
  UserCircle,
} from "lucide-react";

import { Routes, Route, useNavigate } from "react-router-dom";

import CountryDetails from "./pages/CountryDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useAuth } from "./context/AuthContext";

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
  headerInner: {
    maxWidth: "1250px",
    margin: "auto",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "17px",
    fontWeight: "bold",
  },
  heroTitle: {
    fontSize: "clamp(30px, 5vw, 48px)",
    margin: "35px 0 10px",
  },
  heroText: {
    color: "#dceaff",
    fontSize: "16px",
    lineHeight: 1.6,
    maxWidth: "650px",
  },
  main: {
    maxWidth: "1250px",
    margin: "auto",
    padding: "30px 20px",
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
    marginBottom: "25px",
  },
  stat: {
    background: "white",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 3px 15px rgba(20,40,80,.06)",
  },
  controls: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginBottom: "22px",
  },
  input: {
    flex: "1 1 230px",
    minWidth: "180px",
    padding: "13px 15px",
    border: "1px solid #d7deea",
    borderRadius: "9px",
    background: "white",
    color: "#17233d",
    outline: "none",
  },
  select: {
    flex: "1 1 150px",
    padding: "13px",
    border: "1px solid #d7deea",
    borderRadius: "9px",
    background: "white",
    color: "#17233d",
  },
  button: {
    padding: "12px 16px",
    border: "none",
    borderRadius: "9px",
    background: "#1765a8",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(245px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "white",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 4px 18px rgba(20,40,80,.07)",
    border: "1px solid #e8edf5",
  },
  flag: {
    width: "100%",
    height: "155px",
    objectFit: "contain",
    background: "#f8fafc",
    padding: "15px",
  },
  cardBody: {
    padding: "17px",
  },
  muted: {
    color: "#68758a",
    fontSize: "13px",
    lineHeight: 1.7,
  },
  smallButton: {
    padding: "9px 12px",
    border: "1px solid #d7deea",
    borderRadius: "8px",
    background: "white",
    color: "#1765a8",
    cursor: "pointer",
    fontWeight: "bold",
  },
  error: {
    background: "#fff0f0",
    color: "#a52222",
    padding: "18px",
    borderRadius: "10px",
    marginBottom: "20px",
  },
  footer: {
    textAlign: "center",
    padding: "30px 20px",
    marginTop: "30px",
    background: "linear-gradient(120deg, #102a56, #1765a8)",
    color: "#ffffff",
    fontSize: "14px",
    lineHeight: 1.8,
  },
};

function getLanguages(country) {
  const languages = country.languages;

  if (Array.isArray(languages)) {
    return languages
      .map((language) =>
        typeof language === "string"
          ? language
          : language.name ||
            language.name_english ||
            language.english_name
      )
      .filter(Boolean);
  }

  if (languages && typeof languages === "object") {
    return Object.values(languages)
      .map((language) =>
        typeof language === "string"
          ? language
          : language?.name
      )
      .filter(Boolean);
  }

  return [];
}

function getCurrencies(country) {
  const currencies = country.currencies;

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

function formatNumber(value) {
  if (value === null || value === undefined || value === "") {
    return "Not available";
  }

  return Number(value).toLocaleString("en-IN");
}

function normaliseCountry(country) {
  const code = country.codes?.alpha_2 || country.cca2 || "";
  const capitals = country.capitals;

  let capital = "Not available";

  if (Array.isArray(capitals) && capitals.length > 0) {
    capital = capitals
      .map((item) =>
        typeof item === "string" ? item : item?.name
      )
      .filter(Boolean)
      .join(", ");
  } else if (typeof country.capital === "string") {
    capital = country.capital;
  } else if (Array.isArray(country.capital)) {
    capital = country.capital.join(", ");
  }

  return {
    id: code || country.codes?.alpha_3 || country.names?.common,
    name:
      country.names?.common ||
      country.name?.common ||
      country.name ||
      "Unknown country",
    officialName:
      country.names?.official ||
      country.name?.official ||
      "Not available",
    code: code || country.codes?.alpha_3 || "",
    flag:
      country.flag?.url_svg ||
      country.flag?.url_png ||
      (code
        ? `https://flagcdn.com/${code.toLowerCase()}.svg`
        : ""),
    flagEmoji: country.flag?.emoji || "",
    capital,
    region: country.region || "Other",
    subregion: country.subregion || "Not available",
    population: country.population ?? null,
    area:
      country.area?.kilometers ??
      country.area?.km2 ??
      country.area ??
      null,
    languages: getLanguages(country),
    currencies: getCurrencies(country),
    borders: Array.isArray(country.borders)
      ? country.borders.join(", ")
      : "None",
    timezones: Array.isArray(country.timezones)
      ? country.timezones.join(", ")
      : "Not available",
  };
}

function CountryCard({
  country,
  isFavourite,
  onFavourite,
  isCompared,
  onCompare,
  onDetails,
}) {
  return (
    <article style={styles.card}>
      {country.flag ? (
        <img
          src={country.flag}
          alt={`${country.name} flag`}
          style={styles.flag}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      ) : (
        <div
          style={{
            ...styles.flag,
            display: "grid",
            placeItems: "center",
          }}
        >
          <span style={{ fontSize: "55px" }}>
            {country.flagEmoji || "🌍"}
          </span>
        </div>
      )}

      <div style={styles.cardBody}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
            alignItems: "flex-start",
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 5px", fontSize: "20px" }}>
              {country.name}
            </h3>

            <p style={{ ...styles.muted, margin: 0 }}>
              {country.officialName}
            </p>
          </div>

          <button
            onClick={() => onFavourite(country.id)}
            aria-label="Toggle favourite"
            title={isFavourite ? "Remove favourite" : "Add favourite"}
            style={{
              border: "none",
              background: "transparent",
              color: isFavourite ? "#e54862" : "#8995a8",
              cursor: "pointer",
              fontSize: "22px",
            }}
          >
            <Heart
              size={22}
              fill={isFavourite ? "#e54862" : "none"}
            />
          </button>
        </div>

        <div style={{ marginTop: "15px", ...styles.muted }}>
          <p><strong>Capital:</strong> {country.capital}</p>
          <p><strong>Region:</strong> {country.region}</p>
          <p>
            <strong>Population:</strong>{" "}
            {formatNumber(country.population)}
          </p>
          <p>
            <strong>Area:</strong>{" "}
            {formatNumber(country.area)} km²
          </p>
          <p><strong>Currency:</strong> {country.currencies}</p>
          <p>
            <strong>Languages:</strong>{" "}
            {country.languages.join(", ") || "Not available"}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "8px",
            marginTop: "14px",
            flexWrap: "wrap",
          }}
        >
          <button
            style={{
              ...styles.smallButton,
              background: isCompared ? "#e8f2ff" : "white",
            }}
            onClick={() => onCompare(country)}
          >
            {isCompared ? "Remove compare" : "Compare"}
          </button>

          <button
            style={styles.button}
            onClick={() => onDetails(country.code)}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  function handleLogout() {
    logout();
    setCompareList([]);
    setShowCompare(false);
    setShowFavourites(false);
    navigate("/");
  }

  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");
  const [language, setLanguage] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [showFavourites, setShowFavourites] = useState(false);

  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("country-favourites") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [compareList, setCompareList] = useState([]);
  const [showCompare, setShowCompare] = useState(false);

  async function loadCountries() {
    setLoading(true);
    setError("");

    try {
      if (!API_KEY) {
        throw new Error(
          "API key is missing. Add VITE_REST_COUNTRIES_API_KEY to your .env file."
        );
      }

      let allCountries = [];
      let offset = 0;
      let hasMore = true;

      while (hasMore) {
        const response = await fetch(
          `${API_URL}?limit=100&offset=${offset}`,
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
            "The API response did not contain country records."
          );
        }

        allCountries = allCountries.concat(records);

        hasMore = Boolean(result.data?.meta?.more);
        offset += 100;

        if (allCountries.length > 1000) {
          break;
        }
      }

      const formattedCountries = allCountries.map(normaliseCountry);

      setCountries(
        formattedCountries.sort((a, b) =>
          a.name.localeCompare(b.name)
        )
      );
    } catch (err) {
      setError(err.message || "Unable to load countries.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCountries();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "country-favourites",
      JSON.stringify(favourites)
    );
  }, [favourites]);

  const regions = useMemo(
    () => [
      "All",
      ...new Set(
        countries.map((country) => country.region).filter(Boolean)
      ),
    ],
    [countries]
  );

  const languages = useMemo(
    () => [
      "All",
      ...new Set(
        countries.flatMap((country) => country.languages)
      ),
    ].sort((a, b) =>
      a === "All"
        ? -1
        : b === "All"
          ? 1
          : a.localeCompare(b)
    ),
    [countries]
  );

  const filteredCountries = useMemo(() => {
    let result = [...countries];

    if (search.trim()) {
      const searchValue = search.toLowerCase();

      result = result.filter((country) =>
        [
          country.name,
          country.officialName,
          country.capital,
          country.region,
          country.code,
        ]
          .join(" ")
          .toLowerCase()
          .includes(searchValue)
      );
    }

    if (region !== "All") {
      result = result.filter(
        (country) => country.region === region
      );
    }

    if (language !== "All") {
      result = result.filter((country) =>
        country.languages.includes(language)
      );
    }

    if (showFavourites) {
      result = result.filter((country) =>
        favourites.includes(country.id)
      );
    }

    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "population") {
      result.sort(
        (a, b) => (b.population || 0) - (a.population || 0)
      );
    } else if (sortBy === "area") {
      result.sort((a, b) => (b.area || 0) - (a.area || 0));
    }

    return result;
  }, [
    countries,
    search,
    region,
    language,
    sortBy,
    showFavourites,
    favourites,
  ]);

  // RBAC: Only registered users can add or remove favourites.
  function toggleFavourite(id) {
    if (!user) {
      alert("Please login or register to add favourite countries.");
      navigate("/login");
      return;
    }

    setFavourites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  // RBAC: Only registered users can compare countries.
  function toggleCompare(country) {
    if (!user) {
      alert("Please login or register to compare countries.");
      navigate("/login");
      return;
    }

    setCompareList((previous) => {
      const alreadySelected = previous.some(
        (item) => item.id === country.id
      );

      if (alreadySelected) {
        return previous.filter(
          (item) => item.id !== country.id
        );
      }

      if (previous.length >= 2) {
        alert("You can compare only two countries at a time.");
        return previous;
      }

      return [...previous, country];
    });
  }

  const statItems = [
    {
      title: "Countries loaded",
      value: countries.length,
      icon: <Globe2 size={24} color="#1765a8" />,
    },
    {
      title: "Regions",
      value: Math.max(regions.length - 1, 0),
      icon: <MapPin size={24} color="#1765a8" />,
    },
    {
      title: "Favourites",
      value: favourites.length,
      icon: <Heart size={24} color="#e54862" />,
    },
    {
      title: "Results shown",
      value: filteredCountries.length,
      icon: <Users size={24} color="#1765a8" />,
    },
  ];

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.brand}>
            <Globe2 size={25} />
            <span>COUNTRY EXPLORER</span>
          </div>

          <h1 style={styles.heroTitle}>Explore the World</h1>

          <p style={styles.heroText}>
            Discover countries, explore their cultures, compare
            population and area, and learn important facts from
            around the world.
          </p>

          {/* User account section */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "22px",
            }}
          >
            {user ? (
              <>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "9px",
                    background: "rgba(255,255,255,0.14)",
                    padding: "10px 14px",
                    borderRadius: "9px",
                  }}
                >
                  <UserCircle size={25} />

                  <div>
                    <div style={{ fontWeight: "bold" }}>
                      {user.name || user.email}
                    </div>

                    <div style={{ fontSize: "12px", color: "#dceaff" }}>
                      {user.role || "Registered User"}
                    </div>
                  </div>
                </div>

                <button
                  style={styles.smallButton}
                  onClick={handleLogout}
                >
                  <LogOut
                    size={15}
                    style={{
                      verticalAlign: "middle",
                      marginRight: "6px",
                    }}
                  />
                  Logout
                </button>
              </>
            ) : (
              <>
                <div
                  style={{
                    background: "rgba(255,255,255,0.14)",
                    padding: "10px 14px",
                    borderRadius: "9px",
                    fontSize: "14px",
                  }}
                >
                  Guest User
                </div>

                <button
                  style={styles.smallButton}
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>

                <button
                  style={styles.smallButton}
                  onClick={() => navigate("/register")}
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main style={styles.main}>
        <section style={styles.stats}>
          {statItems.map((item) => (
            <div style={styles.stat} key={item.title}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={styles.muted}>{item.title}</span>
                {item.icon}
              </div>

              <h2 style={{ margin: "12px 0 0", fontSize: "28px" }}>
                {item.value}
              </h2>
            </div>
          ))}
        </section>

        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "15px",
            }}
          >
            <h2 style={{ margin: 0 }}>Find a country</h2>

            <button
              style={styles.button}
              onClick={loadCountries}
              disabled={loading}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                }}
              >
                <RefreshCw size={16} />
                {loading ? "Loading..." : "Refresh countries"}
              </span>
            </button>
          </div>

          <div style={styles.controls}>
            <div
              style={{
                ...styles.input,
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Search size={19} color="#718096" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search country, capital or code..."
                style={{
                  border: "none",
                  outline: "none",
                  width: "100%",
                  background: "transparent",
                  color: "#17233d",
                }}
              />
            </div>

            <select
              style={styles.select}
              value={region}
              onChange={(event) => setRegion(event.target.value)}
            >
              {regions.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All regions" : item}
                </option>
              ))}
            </select>

            <select
              style={styles.select}
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              {languages.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All languages" : item}
                </option>
              ))}
            </select>

            <select
              style={styles.select}
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="name">Sort by name</option>
              <option value="population">Sort by population</option>
              <option value="area">Sort by area</option>
            </select>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              alignItems: "center",
              marginBottom: "22px",
            }}
          >
            <button
              style={{
                ...styles.smallButton,
                background: showFavourites ? "#fff0f3" : "white",
                color: showFavourites ? "#d83250" : "#1765a8",
              }}
              onClick={() => {
                if (!user) {
                  alert("Please login or register to view favourites.");
                  navigate("/login");
                  return;
                }

                setShowFavourites((value) => !value);
              }}
            >
              <Heart
                size={15}
                fill={showFavourites ? "#e54862" : "none"}
                style={{
                  verticalAlign: "middle",
                  marginRight: "5px",
                }}
              />
              {showFavourites
                ? "Show all countries"
                : "Show favourites"}
            </button>

            <button
              style={styles.smallButton}
              onClick={() => {
                if (!user) {
                  alert("Please login or register to compare countries.");
                  navigate("/login");
                  return;
                }

                setShowCompare((value) => !value);
              }}
            >
              <GitCompareArrows
                size={15}
                style={{
                  verticalAlign: "middle",
                  marginRight: "5px",
                }}
              />
              Compare ({compareList.length}/2)
            </button>

            <button
              style={styles.smallButton}
              onClick={() => {
                setSearch("");
                setRegion("All");
                setLanguage("All");
                setSortBy("name");
                setShowFavourites(false);
              }}
            >
              <X
                size={15}
                style={{
                  verticalAlign: "middle",
                  marginRight: "5px",
                }}
              />
              Clear filters
            </button>
          </div>
        </section>

        {error && (
          <div style={styles.error}>
            <h3 style={{ marginTop: 0 }}>Unable to load countries</h3>
            <p>{error}</p>

            <button style={styles.button} onClick={loadCountries}>
              Try Again
            </button>
          </div>
        )}

        {showCompare && user && (
          <section
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              marginBottom: "25px",
              border: "1px solid #e3eaf3",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3 style={{ marginTop: 0 }}>Country comparison</h3>

              <button
                style={styles.smallButton}
                onClick={() => setCompareList([])}
              >
                Clear comparison
              </button>
            </div>

            {compareList.length === 0 ? (
              <p style={styles.muted}>
                Select up to two countries using the Compare button.
              </p>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "15px",
                }}
              >
                {compareList.map((country) => (
                  <div
                    key={country.id}
                    style={{
                      background: "#f4f7fb",
                      padding: "15px",
                      borderRadius: "10px",
                    }}
                  >
                    <h3>{country.flagEmoji} {country.name}</h3>

                    <p style={styles.muted}>
                      Population: {formatNumber(country.population)}
                    </p>

                    <p style={styles.muted}>
                      Area: {formatNumber(country.area)} km²
                    </p>

                    <p style={styles.muted}>
                      Region: {country.region}
                    </p>

                    <p style={styles.muted}>
                      Capital: {country.capital}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {compareList.length === 2 && (
              <p style={{ color: "#1765a8", fontWeight: "bold" }}>
                Both countries are selected for comparison.
              </p>
            )}
          </section>
        )}

        {loading ? (
          <div style={{ textAlign: "center", padding: "55px 10px" }}>
            <RefreshCw size={35} color="#1765a8" />

            <h3>Loading countries...</h3>

            <p style={styles.muted}>
              Please wait while we collect country information.
            </p>
          </div>
        ) : (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "18px",
              }}
            >
              <h2 style={{ margin: 0 }}>Countries</h2>

              <span style={styles.muted}>
                Showing {filteredCountries.length} countries
              </span>
            </div>

            {filteredCountries.length === 0 ? (
              <div
                style={{
                  background: "white",
                  textAlign: "center",
                  padding: "45px 15px",
                  borderRadius: "12px",
                }}
              >
                <Globe2 size={35} color="#8a9ab1" />

                <h3>No countries found</h3>

                <p style={styles.muted}>
                  Try changing your search or filters.
                </p>
              </div>
            ) : (
              <div style={styles.grid}>
                {filteredCountries.map((country) => (
                  <CountryCard
                    key={country.id}
                    country={country}
                    isFavourite={favourites.includes(country.id)}
                    onFavourite={toggleFavourite}
                    isCompared={compareList.some(
                      (item) => item.id === country.id
                    )}
                    onCompare={toggleCompare}
                    onDetails={(code) =>
                      navigate(`/country/${code}`)
                    }
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer style={styles.footer}>
        <div style={{ fontSize: "16px", fontWeight: "bold" }}>
          Country Information Explorer
        </div>

        <div style={{ marginTop: "8px" }}>
          Made with{" "}
          <span style={{ color: "#ff3b5c", fontSize: "20px" }}>❤️</span>
          {" "}by <strong>Nabin</strong>
        </div>

        <div style={{ marginTop: "8px", fontSize: "12px", color: "#dceaff" }}>
          © 2026 Country Information Explorer | Full Stack Development Project
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />

      <Route
        path="/country/:code"
        element={<CountryDetails />}
      />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="*" element={<Dashboard />} />
    </Routes>
  );
}