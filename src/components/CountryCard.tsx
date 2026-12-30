
import { Heart } from "lucide-react";

interface Country {
  id: string;
  name: string;
  officialName: string;
  code: string;
  flag: string;
  flagEmoji: string;
  capital: string;
  region: string;
  population: number | null;
  area: number | null;
  currencies: string;
  languages: string[];
}

interface CountryCardProps {
  country: Country;
  isFavourite: boolean;
  onFavourite: (id: string) => void;
  isCompared: boolean;
  onCompare: (country: Country) => void;
  onDetails: (code: string) => void;
}

function formatNumber(value: number | null) {
  if (value === null || value === undefined) {
    return "Not available";
  }

  return value.toLocaleString("en-IN");
}

export default function CountryCard({
  country,
  isFavourite,
  onFavourite,
  isCompared,
  onCompare,
  onDetails,
}: CountryCardProps) {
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
        <div style={styles.fallbackFlag}>
          {country.flagEmoji || "🌍"}
        </div>
      )}

      <div style={styles.cardBody}>
        <div style={styles.heading}>
          <div>
            <h3 style={styles.name}>{country.name}</h3>
            <p style={styles.muted}>{country.officialName}</p>
          </div>

          <button
            onClick={() => onFavourite(country.id)}
            aria-label="Toggle favourite"
            title={isFavourite ? "Remove favourite" : "Add favourite"}
            style={{
              ...styles.heartButton,
              color: isFavourite ? "#e54862" : "#8995a8",
            }}
          >
            <Heart
              size={22}
              fill={isFavourite ? "#e54862" : "none"}
            />
          </button>
        </div>

        <div style={styles.details}>
          <p><strong>Capital:</strong> {country.capital}</p>
          <p><strong>Region:</strong> {country.region}</p>
          <p><strong>Population:</strong> {formatNumber(country.population)}</p>
          <p><strong>Area:</strong> {formatNumber(country.area)} km²</p>
          <p><strong>Currency:</strong> {country.currencies}</p>
          <p><strong>Languages:</strong> {country.languages.join(", ") || "Not available"}</p>
        </div>

        <div style={styles.actions}>
          <button
            style={{
              ...styles.compareButton,
              background: isCompared ? "#e8f2ff" : "white",
            }}
            onClick={() => onCompare(country)}
          >
            {isCompared ? "Remove compare" : "Compare"}
          </button>

          <button
            style={styles.detailsButton}
            onClick={() => onDetails(country.code)}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

const styles: Record<string, React.CSSProperties> = {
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
  fallbackFlag: {
    height: "155px",
    display: "grid",
    placeItems: "center",
    background: "#f8fafc",
    fontSize: "55px",
  },
  cardBody: {
    padding: "17px",
  },
  heading: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
    alignItems: "flex-start",
  },
  name: {
    margin: "0 0 5px",
    fontSize: "20px",
  },
  muted: {
    color: "#68758a",
    fontSize: "13px",
    lineHeight: 1.7,
    margin: 0,
  },
  heartButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "22px",
  },
  details: {
    marginTop: "15px",
    color: "#68758a",
    fontSize: "13px",
    lineHeight: 1.7,
  },
  actions: {
    display: "flex",
    gap: "8px",
    marginTop: "14px",
    flexWrap: "wrap",
  },
  compareButton: {
    padding: "9px 12px",
    border: "1px solid #d7deea",
    borderRadius: "8px",
    color: "#1765a8",
    cursor: "pointer",
    fontWeight: "bold",
  },
  detailsButton: {
    padding: "12px 16px",
    border: "none",
    borderRadius: "9px",
    background: "#1765a8",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
