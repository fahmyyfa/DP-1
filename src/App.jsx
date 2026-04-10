import React, { useState, useEffect } from "react";
import { Viewer, Worker } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import { supabase } from "./supabaseClient";

import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

const App = () => {
  const GOOGLE_API_KEY = "AIzaSyC8lY0U3hsf20GIXxKMyPvkmdtEryDUVHM";
  const fileId = "1ewNhvYGoxFjso9puvNEKWY0a41lAOUaZ";

  const pdfUrl = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&key=${GOOGLE_API_KEY}`;

  const [initialPage, setInitialPage] = useState(null);
  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  useEffect(() => {
    const fetchProgress = async () => {
      const { data, error } = await supabase
        .from("pdf_tracker")
        .select("last_page")
        .eq("file_id", fileId)
        .maybeSingle();

      if (error) console.error("Error Supabase:", error);

      setInitialPage(data ? data.last_page - 1 : 0);
    };
    fetchProgress();
  }, []);

  const handlePageChange = async (e) => {
    const { error } = await supabase.from("pdf_tracker").upsert(
      {
        file_id: fileId,
        last_page: e.currentPage + 1,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "file_id" },
    );

    if (error) console.error("Gagal simpan progress:", error);
  };

  if (initialPage === null)
    return (
      <div style={{ padding: "20px" }}>
        Menghubungkan ke Google Drive & Supabase...
      </div>
    );

  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
        <Viewer
          fileUrl={pdfUrl}
          initialPage={initialPage}
          plugins={[defaultLayoutPluginInstance]}
          onPageChange={handlePageChange}
          onDocumentLoadError={(err) =>
            alert("Cek Izin File Drive: " + err.message)
          }
        />
      </Worker>
    </div>
  );
};

export default App;
