import deleteImages from "./utils/deleteImages";

export const createEvent = async (event, currentUser, dispatch) => {
  // Déclenche le début du chargement
  dispatch({ type: 'START_LOADING' });

  try {
    // Envoie de la requête POST pour créer l'événement
    const response = await fetch('http://localhost:5000/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${currentUser?.token}`, // Ajout du token d'autorisation si disponible
      },
      body: JSON.stringify(event), // Conversion de l'objet événement en JSON
    });

    // Si la réponse n'est pas ok, on lève une erreur
    if (!response.ok) {
      throw new Error('Erreur lors de la création de l\'événement');
    }

    // Récupération du résultat (l'événement créé)
    const result = await response.json();

    // Si un résultat est renvoyé
    if (result) {
      // Déclenche l'alerte de succès
      dispatch({
        type: 'UPDATE_ALERT',
        payload: {
          open: true,
          severity: 'success',
          message: 'Les événements ont été enregistrés avec succès',
        },
      });

      // Mise à jour de la section et de l'événement
      dispatch({ type: 'UPDATE_SECTION', payload: 0 });
      dispatch({ type: 'UPDATE_EVENT', payload: result });
    }
  } catch (error) {
    // Gestion des erreurs
    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'error',
        message: error.message,
      },
    });
  }

  // Fin du chargement
  dispatch({ type: 'END_LOADING' });
};

export const getEvents = async (dispatch) => {
  try {
    const response = await fetch('http://localhost:5000/events', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des événements');
    }

    const result = await response.json();

    // S'assurer que result contient bien des événements
    if (result.success && result.result) {
      // Ajouter un champ id dans chaque événement
      const eventsWithId = result.result.map(event => ({
        ...event,
        id: event._id, // Remplacez _id par id
      }));

      // Dispatchez les événements avec l'id
      dispatch({ type: 'UPDATE_EVENTS', payload: eventsWithId });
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

export const deleteEvents = async (event, currentUser, dispatch) => {
  dispatch({ type: 'START_LOADING' });

  const result = await fetch('http://localhost:5000/events' + `/${event._id}`, {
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
        message: 'Le event a été supprimé avec succès',
      },
    });
    dispatch({ type: 'UPDATE_EVENTS', payload: result });
  }

  dispatch({ type: 'END_LOADING' });
};

export const updateEvents = async (event, deletedImages, currentUser, dispatch, updatedEvent) => {
  dispatch({ type: 'START_LOADING' });

  try {
    // Envoi de la requête PATCH pour mettre à jour l'événement
    const response = await fetch(`http://localhost:5000/events/${updatedEvent._id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${currentUser?.token}`, // Ajout du token d'autorisation
      },
      body: JSON.stringify(event), // Envoi des données de l'événement
    });

    // Si la réponse n'est pas ok, on lève une erreur
    if (!response.ok) {
      throw new Error('Erreur lors de la mise à jour de l\'événement');
    }

    // Récupération du résultat (l'événement mis à jour)
    const result = await response.json();

    // Si un résultat est renvoyé
    if (result) {
      // Déclenche l'alerte de succès
      dispatch({
        type: 'UPDATE_ALERT',
        payload: {
          open: true,
          severity: 'success',
          message: 'L\'événement a été modifié avec succès',
        },
      });

      // Appel de la fonction pour nettoyer les images
      clearEvent(dispatch, currentUser, deletedImages, updatedEvent);

      // Mise à jour de la section et de l'événement
      dispatch({ type: 'UPDATE_SECTION', payload: 0 });
      dispatch({ type: 'UPDATE_EVENT', payload: result });
    }
  } catch (error) {
    // Gestion des erreurs
    dispatch({
      type: 'UPDATE_ALERT',
      payload: {
        open: true,
        severity: 'error',
        message: error.message,
      },
    });
  }

  // Fin du chargement
  dispatch({ type: 'END_LOADING' });
};

export const clearEvent = (dispatch, currentUser, images=[], updatedEvent=null)=>{
  dispatch({type:'RESET_EVENT'})

  if(updatedEvent){
    deleteImages(images, updatedEvent.uid)
  }else{
    deleteImages(images, currentUser.id)
  }
};






