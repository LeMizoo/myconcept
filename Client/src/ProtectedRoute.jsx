import { Navigate } from "react-router-dom";

function ProtectedRoute({
  children,
  isAuthenticated,
  userRole,
  allowedRoles = [], // Par défaut, toutes les routes accessibles
  redirectTo = "/Authentification",
  unauthorizedRedirect = "/", // Redirection si le rôle n'est pas autorisé
}) {
  // Si l'utilisateur n'est pas authentifié
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  // Si le rôle de l'utilisateur n'est pas autorisé
  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    return <Navigate to={unauthorizedRedirect} replace />;
  }

  return children;
}

export default ProtectedRoute;
