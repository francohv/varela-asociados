/**
 * Contenedor de ancho máximo con padding responsive.
 * Reutilizable entre todas las demos de Prisma Studio.
 */
export default function Container({ as: Tag = "div", className = "", children }) {
  return (
    <Tag
      className={`mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10 ${className}`}
    >
      {children}
    </Tag>
  );
}
