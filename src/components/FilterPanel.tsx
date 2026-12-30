
interface FilterPanelProps {
  selectedRegion: string;
  selectedLanguage: string;
  regions: string[];
  languages: string[];
  setSelectedRegion: (value: string) => void;
  setSelectedLanguage: (value: string) => void;
}

export default function FilterPanel({
  selectedRegion,
  selectedLanguage,
  regions,
  languages,
  setSelectedRegion,
  setSelectedLanguage,
}: FilterPanelProps) {
  return (
    <>
      <select
        style={styles.select}
        value={selectedRegion}
        onChange={(event) => setSelectedRegion(event.target.value)}
      >
        {regions.map((region) => (
          <option key={region} value={region}>
            {region === "All" ? "All regions" : region}
          </option>
        ))}
      </select>

      <select
        style={styles.select}
        value={selectedLanguage}
        onChange={(event) => setSelectedLanguage(event.target.value)}
      >
        {languages.map((language) => (
          <option key={language} value={language}>
            {language === "All" ? "All languages" : language}
          </option>
        ))}
      </select>
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  select: {
    flex: "1 1 150px",
    padding: "13px",
    border: "1px solid #d7deea",
    borderRadius: "9px",
    background: "white",
    color: "#17233d",
  },
};
