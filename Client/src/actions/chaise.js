const url = 'http://localhost:5000/chaises';

export const getChaises = async (dispatch) => {
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des chaises');
    }

    const result = await response.json();

    if (result.success && result.result) {
      const chaisesWithId = result.result.map(chaise => ({
        ...chaise,
        id: chaise._id, // Remplacer _id par id pour la clé unique
      }));

      dispatch({ type: 'UPDATE_CHAISES', payload: chaisesWithId });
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

export const createChaise = async (chaise, dispatch) => {
  dispatch({ type: 'START_LOADING' });

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(chaise),
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la création du chaise');
    }

    const result = await response.json();

    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'success',
        message: 'Le chaise a été enregistré avec succès.',
      },
    });

    dispatch({ type: 'UPDATE_CHAISE', payload: result });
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