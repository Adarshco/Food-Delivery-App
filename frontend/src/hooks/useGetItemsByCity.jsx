
import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { serverUrl } from "../App";
import { setItemsInMyCity } from "../redux/userSlice";

function useGetItemsByCity() {
  const dispatch = useDispatch();
  const { currentCity } = useSelector((state) => state.user);

  useEffect(() => {
    if (!currentCity || !serverUrl) {
      return;
    }

    const fetchItems = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/item/get-by-city/${encodeURIComponent(currentCity)}`,
          {
            withCredentials: true,
          }
        );

        dispatch(setItemsInMyCity(result.data));

        console.log("Items fetched:", result.data);
      } catch (error) {
        console.error(
          "Fetch items error:",
          error.response?.data || error.message
        );
      }
    };

    fetchItems();
  }, [currentCity, dispatch]);
}

export default useGetItemsByCity;
