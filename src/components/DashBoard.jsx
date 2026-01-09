import React from "react";
import axiosClient from "../axios/axioxClint";
import * as endpoint from "/src/axios/endpoint.config.js";
import  useStore  from "../store/userStore";

const DashBoard = () => {
  const [files, setFiles] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const user = useStore((state) => state.user);
  console.log("User in DashBoard:", user);

  const handleClick = async (e) => {
    e?.preventDefault?.();
    setLoading(true);
    try {
      // axiosClient returns response.data (see axioxClint interceptor)
      const res = await axiosClient.post(endpoint.fileStore, {
        organizationId: 2,
        searchType: { name: "GLOBAL", id: null },
        filters: [],
        pageNumber: 1,
        pageSize: 10,
      });

      // API may return images under Data.images or images
      const images = res?.Data?.images || res?.images || [];
      setFiles(Array.isArray(images) ? images : []);
    } catch (error) {
      console.error("Request failed:", error);
      setFiles([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={handleClick} disabled={loading}>
        {loading ? "Loading..." : "Fetch Files"}
      </button>
      <div>{user ? `Logged in as: ${user.email}` : "Not logged in"}</div>

      <ul>
        {files.map((item, index) => {
          const key = item && (item._id || item.fileUID || index);

          if (item === null || item === undefined) return <li key={key}>{String(item)}</li>;
          if (typeof item === "string" || typeof item === "number" || typeof item === "boolean")
            return <li key={key}>{String(item)}</li>;

          const filename = item.filename ?? item.name ?? null;
          const url = item.url ?? item.path ?? null;

          return (
            <li key={key} style={{ margin: "0.5rem 0" }}>
              <div>{filename}</div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default DashBoard;
