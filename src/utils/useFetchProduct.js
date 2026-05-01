import { UserLock } from "lucide-react";
import { useEffect, useState } from "react";

export const useFetchProducts = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [meta, setMeta] = useState([]);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((malumot) => {
        setData(malumot.data);
        setMeta(malumot.meta);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, [url]);
  return { data, loading,meta };
};
