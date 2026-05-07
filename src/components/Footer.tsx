export const CustomFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        padding: "1.5rem",
        marginTop: "2rem",
        borderTop: "1px solid #ccc",
        textAlign: "center",
        fontSize: "0.9rem",
        color: "#666",
      }}
    >
      <p>&copy; {currentYear} - OMDb Explorer</p>
      <p>Actividad Obligatoria 2</p>
    </footer>
  );
};

export default CustomFooter;
