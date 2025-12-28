import axios from "axios";
import { retry } from "../utils/retry";
import { getAccessToken } from "../auth/oauth.service";

export async function fetchExternalData() {
  return retry(async () => {
    const token = await getAccessToken();
    const res = await axios.get(
      "https://jsonplaceholder.typicode.com/posts", 
      {
        timeout: 3000,
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    return res.data;
  });
}
