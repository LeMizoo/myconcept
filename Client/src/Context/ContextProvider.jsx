// ContextProvider.js

import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import reducer from './reducer';

const initialState = {
  currentUser: JSON.parse(localStorage.getItem('currentUser')) || null,
  loading: false,
  alert: { open: false, severity: 'info', message: '' },
  profile: { open: false, file: null, photoURL: '' },
  images: [],
  deletedImages: [],
  addedImages: [],
  users: [],
  section: 0,
  details: {
    nom_event: '',
    description: '',
    nbr_pers: 0,
    type_event: '',
    jour_event: '',
    adresse: '',
    plan_table: '',
    prix: '',
    promotion:'',
    categorie_event:''
  },
  events: [],
  event: null,
  updatedEvent: null,
  clients: [], // Liste des clients
  client: null, // Client spécifique à afficher
  updatedClient: null, // Client mis à jour
  chaises: [],
  chaise: null,
  updatedChaise: null,
};

const Context = createContext(initialState);

export const useValue = () => {
  return useContext(Context);
};

const ContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const mapRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
      dispatch({ type: 'UPDATE_USER', payload: currentUser });
    }
  }, []);

  useEffect(() => {
    if (state.currentUser) {
      const user = JSON.parse(localStorage.getItem(state.currentUser.id));
      if (user) {
        dispatch({ type: 'UPDATE_DETAILS', payload: user.details });
        dispatch({ type: 'UPDATE_IMAGES', payload: user.images });
        dispatch({ type: 'UPDATE_UPDATED_EVENT', payload: user.updatedEvent });
        dispatch({ type: 'UPDATE_DELETED_IMAGES', payload: user.deletedImages });
        dispatch({ type: 'UPDATE_ADDED_IMAGES', payload: user.addedImages });
      }
    }
  }, [state.currentUser]);

  return (
    <Context.Provider value={{ state, dispatch, mapRef, containerRef }}>
      {children}
    </Context.Provider>
  );
};

export default ContextProvider;
