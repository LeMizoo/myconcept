// utils/fetchImageUrls.js
import { getStorage, ref, getDownloadURL } from "firebase/storage";

const fetchImageUrls = async (imagePaths) => {
  const storage = getStorage();
  const urls = await Promise.all(
    imagePaths.map(async (path) => {
      const storageRef = ref(storage, path);
      const url = await getDownloadURL(storageRef);
      return url;
    })
  );
  return urls;
};

export default fetchImageUrls;
