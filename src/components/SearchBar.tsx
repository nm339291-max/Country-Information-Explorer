
interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {
  return (
    <div style={styles.container}>
      <input
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search country, capital or code..."
        style={styles.input}
      />
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    flex: "1 1 230px",
    minWidth: "180px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 15px",
    border: "1px solid #d7deea",
    borderRadius: "9px",
    background: "white",
    color: "#17233d",
    outline: "none",
  },
};
