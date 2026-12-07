
import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { serverUrl } from "../App";
import { setShopsInMyCity } from "../redux/userSlice";

function useGetShopByCity() {
  const dispatch = useDispatch();
  const { currentCity } = useSelector((state) => state.user);

  useEffect(() => {
    if (!currentCity || !serverUrl) {
      return;
    }

    const fetchShops = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/shop/get-by-city/${encodeURIComponent(currentCity)}`,
          { withCredentials: true }
        );

        dispatch(setShopsInMyCity(result.data));
        console.log("Shops fetched:", result.data);
      } catch (error) {
        console.error(
          "Fetch shops error:",
          error.response?.data || error.message
        );
      }
    };

    fetchShops();
  }, [currentCity, dispatch]);
}

export default useGetShopByCity;
