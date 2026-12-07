const url = 'http://localhost:5000/client';

export const getClients = async (dispatch) => {
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des clients');
    }

    const result = await response.json();

    if (result.success && result.result) {
      const clientsWithId = result.result.map(client => ({
        ...client,
        id: client._id, // Remplacer _id par id pour la clé unique
      }));

      dispatch({ type: 'UPDATE_CLIENTS', payload: clientsWithId });
    }
  } catch (error) {
    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'error',
        message: error.message,
      },
    });
  }
};

export const createClient = async (client, dispatch) => {
  dispatch({ type: 'START_LOADING' });

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(client),
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la création du client');
    }

    const result = await response.json();

    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'success',
        message: 'Le client a été enregistré avec succès.',
      },
    });

    dispatch({ type: 'UPDATE_CLIENT', payload: result });
  } catch (error) {
    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'error',
        message: error.message,
      },
    });
  } finally {
    dispatch({ type: 'END_LOADING' });
  }
};

export const deleteClients = async (client, currentUser, dispatch) => {
  dispatch({ type: 'START_LOADING' });

  const result = await fetch(`${url}/${client._id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${currentUser.token}`,
    },
  });

  if (result.ok) {
    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'success',
        message: 'Le client a été supprimé avec succès',
      },
    });
    dispatch({ type: 'UPDATE_CLIENTS', payload: result });
  }

  dispatch({ type: 'END_LOADING' });
};

// actions/clients.js

export const updateClients = async (client, dispatch) => {
  dispatch({ type: 'START_LOADING' });

  try {
    const response = await fetch(`${url}/${client._id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(client),
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la mise à jour du client');
    }

    const updatedClient = await response.json();

    // Mise à jour du client dans le state global via dispatch
    dispatch({
      type: 'UPDATE_CLIENT',
      payload: updatedClient,  // Client mis à jour
    });

    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'success',
        message: 'Client modifié avec succès',
      },
    });
  } catch (error) {
    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'error',
        message: error.message,
      },
    });
  } finally {
    dispatch({ type: 'END_LOADING' });
  }
};



