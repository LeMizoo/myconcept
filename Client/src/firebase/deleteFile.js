import { getStorage, ref, deleteObject } from 'firebase/storage';
import { storage } from './config';

const deleteFile = (filePath) => {
  return new Promise((resolve, reject) => {
    const fileRef = ref(storage, filePath);
    deleteObject(fileRef)
      .then(() => {
        resolve();
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export default deleteFile;
