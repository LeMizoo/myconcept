const fetchData = async ({ url, body, method = 'POST', token }, dispatch) => {
  const options = {
    method: method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: token ? `Bearer ${token}` : '',
    },
    body: body ? JSON.stringify(body) : null,
  };

  console.log('Sending request to:', url);

  try {
    const response = await fetch(url, options);
    
    // Si la réponse HTTP n'est pas OK (pas dans la plage 200-299)
    if (!response.ok) {
      // Récupérer le message d'erreur retourné par le backend
      const errorData = await response.json();
      
      // Affichage d'un message d'erreur personnalisé
      const message = errorData?.message || 'Une erreur est survenue.';
      dispatch({
        type: 'UPDATE_ALERT',
        payload: {
          open: true,
          severity: 'error',
          message: message, // Affichage du message d'erreur personnalisé
        },
      });

      return null; // Ne pas renvoyer de données en cas d'erreur
    }

    // Si la réponse est OK, traiter la réponse JSON
    const result = await response.json();
    console.log('Response received:', result);
    return result;

  } catch (error) {
    console.error('Error in fetchData:', error);

    // Gérer l'erreur générique de manière plus élégante
    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'error',
        message: 'Une erreur est survenue, veuillez réessayer.', // Message d'erreur générique si la requête échoue pour d'autres raisons
      },
    });

    return null;
  }
};

export default fetchData;
