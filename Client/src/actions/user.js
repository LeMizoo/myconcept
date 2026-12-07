import fetchData from './utils/fetchData';
import axios from 'axios';

const url = 'http://localhost:5000/user';

export const register = async (user, dispatch) => {
  dispatch({ type: 'START_LOADING' });

  try {
    // Appel API pour l'enregistrement
    const response = await axios.post(`${url}/register`, user);
    const result = response.data;

    if (result.success) {
      // Mettre à jour l'utilisateur dans l'état global
      dispatch({ type: 'UPDATE_USER', payload: result.user });

      // Afficher un message de succès
      dispatch({
        type: 'UPDATE_ALERT',
        payload: { 
          open: true,
          severity: 'success',
          message: result.message || 'Votre compte a été créé avec succès. Un email de validation a été envoyé à votre adresse.',
        },
      });
      
    } else {
      // Gestion des erreurs
      dispatch({
        type: 'UPDATE_ALERT',
        payload: { 
          open: true,
          severity: 'error',
          message: result.message || 'Une erreur est survenue lors de l\'enregistrement.',
        },
      });
    }
  } catch (error) {
    // Gérer les erreurs globales
    dispatch({
      type: 'UPDATE_ALERT',
      payload: { 
        open: true,
        severity: 'error',
        message: 'Une erreur est survenue. Veuillez réessayer.',
      },
    });
  }

  // Fin du chargement
  dispatch({ type: 'END_LOADING' });
};



export const login = async ({ email, password }, dispatch) => {
  try {
    const body = { email, password };
    const token = localStorage.getItem('token');

    const response = await fetchData({ url: url + '/login', body, method: 'POST', token }, dispatch);

    if (response?.success) {
      const { result } = response;
      // Stocker l'utilisateur actuel dans le localStorage
      localStorage.setItem('currentUser', JSON.stringify(result));
    } else {
      console.error('Login failed');
    }
  } catch (error) {
    console.error('Login error:', error);
  }
};


export const logout = (dispatch) => {
  localStorage.removeItem('auth_token');
  localStorage.removeItem('currentUser');
  dispatch({ type: 'UPDATE_USER', payload: null });
  dispatch({type:'RESET_EVENT'})
};


// actions/user.js


export const getUsers = async (dispatch, currentUser) => {
  try {
    const response = await axios.get('http://localhost:5000/user', {
      headers: {
        Authorization: `Bearer ${currentUser.token}`, // Si tu utilises une authentification basée sur un token
      },
    });
    dispatch({
      type: 'SET_USERS',
      payload: response.data, // on suppose que la réponse contient une liste d'utilisateurs
    });
  } catch (error) {
    console.error('Error fetching users', error);
  }
};
