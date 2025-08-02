import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ userRole, allowedRoles, children }) => {
  if (!userRole) {
    return <div>Chargement en cours...</div>;
  }

  // Si l'utilisateur est superadmin, il peut tout voir
  if (userRole === "superadmin") {
    return <>{children}</>;
  }

  // Si le rôle est dans la liste des rôles autorisés
  if (allowedRoles.includes(userRole)) {
    return <>{children}</>;
  }

  // Sinon, rediriger ou afficher accès refusé
  return <Navigate to="/" replace />;
};

export default ProtectedRoute;
