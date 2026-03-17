// Funktion, die Link-Styles zurückgibt
export const getLinkStyle = (currentPath, path) => ({
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "10px 8px",
  color: "white",
  textDecoration: "none",
  borderRadius: 6,
  background: currentPath === path ? "rgba(255,255,255,0.08)" : "transparent"
});
