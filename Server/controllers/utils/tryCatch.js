const tryCatch = (controller) => {
  return async (req, res) => {
    try {
      await controller(req, res);
    } catch (error) {
      // Afficher l'erreur complète dans les logs du serveur
      console.error('Error details:', error);

      // Renvoyer un message d'erreur plus détaillé (optionnel)
      res.status(500).json({
        success: false,
        message: error.message || 'Something went wrong! try again later',
      });
    }
  };
};

export default tryCatch;
