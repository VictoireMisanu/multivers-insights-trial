/**
 * Translates Firebase error codes into human-readable messages in French
 */
export const getFirebaseErrorMessage = (errorCode: string): string => {
  switch (errorCode) {
    case 'auth/email-already-in-use':
      return 'Cette adresse e-mail est déjà utilisée par un autre compte.';
    case 'auth/invalid-email':
      return 'L\'adresse e-mail n\'est pas valide.';
    case 'auth/weak-password':
      return 'Le mot de passe est trop faible. Utilisez au moins 6 caractères.';
    case 'auth/user-disabled':
      return 'Ce compte utilisateur a été désactivé.';
    case 'auth/user-not-found':
      return 'Aucun utilisateur trouvé avec cette adresse e-mail.';
    case 'auth/wrong-password':
      return 'Mot de passe incorrect.';
    case 'auth/network-request-failed':
      return 'Problème de connexion réseau. Vérifiez votre connexion internet et réessayez.';
    case 'auth/too-many-requests':
      return 'Trop de tentatives. Veuillez réessayer plus tard.';
    case 'auth/popup-closed-by-user':
      return 'Opération annulée. La fenêtre a été fermée avant la fin de l\'authentification.';
    default:
      return `Une erreur s'est produite: ${errorCode}`;
  }
};

/**
 * Handles any error and returns a user-friendly message
 */
export const handleError = (error: any): string => {
  console.error('Error occurred:', error);
  
  if (error?.code) {
    return getFirebaseErrorMessage(error.code);
  }
  
  return error?.message || 'Une erreur inattendue s\'est produite.';
};