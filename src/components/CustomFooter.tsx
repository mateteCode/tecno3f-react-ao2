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
      <p>&copy; {currentYear} - Explorador de Pelis</p>
      <p>Actividad Obligatoria 2 hecha por Matías Lorenzo</p>
    </footer>
  );
};

export default CustomFooter;
