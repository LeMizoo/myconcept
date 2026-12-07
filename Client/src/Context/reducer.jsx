// reducer.js
const reducer = (state, action) => {
  switch (action.type) {
    case 'START_LOADING':
      return { ...state, loading: true };
    case 'END_LOADING':
      return { ...state, loading: false };

    case 'UPDATE_ALERT':
      return { ...state, alert: action.payload };

    case 'UPDATE_PROFILE':
      return { ...state, profile: action.payload };

    case 'UPDATE_USER':
      return { ...state, currentUser: action.payload };

    case 'UPDATE_IMAGES':
      return { ...state, images: [...state.images, ...action.payload] };

    case 'DELETE_IMAGE':
      return {
        ...state,
        images: state.images.filter((image) => image !== action.payload),
      };

    case 'UPDATE_USERS':
      return { ...state, users: action.payload };

    case 'UPDATE_CLIENTS':
      return { ...state, clients: action.payload }; // Mettre à jour les clients

    case 'UPDATE_EVENTS':
      return { ...state, events: action.payload };

    case 'UPDATE_EVENT':
      return { ...state, event: action.payload };

    case 'UPDATE_UPDATED_EVENT':
      return { ...state, updatedEvent: action.payload };

    case 'UPDATE_SECTION':
      return { ...state, section: action.payload };

    case 'UPDATE_ADDED_IMAGES':
      return { ...state, addedImages: [...state.addedImages, ...action.payload] };

    case 'RESET_EVENT':
      return {
        ...state,
        event: null,
        updatedEvent: null,
        deletedImages: [],
        addedImages: [],
        images: [],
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
      };

    case 'UPDATE_DELETED_IMAGES':
      return { ...state, deletedImages: action.payload };

    case 'UPDATE_DETAILS':
      return { ...state, details: { ...state.details, ...action.payload } };

    case 'UPDATE_CLIENT': {
      // On met à jour le client dans la liste des clients
      const updatedClients = state.clients.map(client =>
        client._id === action.payload._id ? action.payload : client
      );
      return {
        ...state,
        clients: updatedClients,  // On met à jour l'état des clients
      };
    }
    case 'UPDATE_CLIENT_PHOTO':
      return {
        ...state,
        updatedClient: {
          ...state.updatedClient,
          photoURL: action.payload, // On met à jour photoURL dans l'état
        },
      };

    case 'UPDATE_UPDATED_CLIENT':
      return {...state, updatedClient:action.payload}
    case 'RESET_CLIENT':
      return {
        ...state,
        images: [],
        updatedClient:null,
        deletedImages:[],
        addedImages:[]
      };
    case 'UPDATE_CHAISES':
    return { ...state, chaises: action.payload };

  case 'UPDATE_CHAISE':
    return { ...state, chaise: action.payload };

    default:
      console.error(`No matched action: ${action.type}`);
      throw new Error(`No matched action: ${action.type}`);
  }
};

export default reducer;
