// uploadFileProgress.js
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from './config';

const uploadFileProgress = (file, folder, fileName, setProgress) => {
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, `${folder}/${fileName}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        // Calcul de la progression
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(progress);  // Mise à jour de la progression
      },
      (error) => {
        reject(error);  // En cas d'erreur
      },
      () => {
        // Une fois l'upload terminé, récupérer l'URL de l'image
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          resolve(downloadURL);  // Renvoie l'URL de l'image
        });
      }
    );
  });
};

export default uploadFileProgress;
