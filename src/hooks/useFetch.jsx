import { useState, useEffect, useCallback } from "react";

export function useFetch(url, method = "GET") {
  let [data, setData] = useState(null);
  let [isPending, setIsPending] = useState(false);
  let [error, setError] = useState(null);
  let [newData, setNewData] = useState(null);
  // const [loading, setLoading] = useState(true);

  const postData = (data) => {
    setNewData({
      method,
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ data }),
    });
  };

  useEffect(() => {
    const getData = async (fetchData) => {
      try {
        setIsPending(true);
        const req = await fetch(url, { ...fetchData });
        if (!req.ok) {
          throw new Error("Something went wrong !");
        }
        const data = await req.json();
        setData(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsPending(false);
      }
    };
    if (method == "GET") getData();

    if (method == "POST" && newData) getData(newData);
  }, [url, method, newData]);

  return { data, isPending, error, postData };
}
