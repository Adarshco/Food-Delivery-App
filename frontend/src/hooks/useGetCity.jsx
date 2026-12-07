
import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  setCurrentAddress,
  setCurrentCity,
  setCurrentState,
} from "../redux/userSlice";

import { setAddress, setLocation } from "../redux/mapSlice";

function useGetCity() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  const apiKey = import.meta.env.VITE_GEOAPIKEY;

  useEffect(() => {
    let cancelled = false;

    const getCity = async () => {
      if (!navigator.geolocation) {
        console.error("Geolocation is not supported");
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            if (cancelled) return;

            dispatch(setLocation({
              lat: latitude,
              lon: longitude,
            }));

            const result = await axios.get(
              "https://api.geoapify.com/v1/geocode/reverse",
              {
                params: {
                  lat: latitude,
                  lon: longitude,
                  format: "json",
                  apiKey,
                },
              }
            );

            if (cancelled) return;

            const address = result.data?.results?.[0];

            if (!address) {
              console.error("City not found");
              return;
            }

            const city = address.city || address.county || address.state_district;

            if (city) {
              dispatch(setCurrentCity(city));
            }

            dispatch(setCurrentState(address.state || ""));
            dispatch(
              setCurrentAddress(
                address.address_line2 || address.address_line1 || ""
              )
            );

            dispatch(setAddress(address.address_line2 || address.address_line1 || ""));

            console.log("Current city:", city);
          } catch (error) {
            console.error("Geoapify error:", error);
          }
        },
        (error) => {
          console.error("Geolocation error:", error.message);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 60000,
        }
      );
    };

    if (userData) {
      getCity();
    }

    return () => {
      cancelled = true;
    };
  }, [userData?._id, apiKey, dispatch]);
}

export default useGetCity;
