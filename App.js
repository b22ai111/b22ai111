import React, { useState } from "react";
import UrlShortenerForm from "./components/UrlShortenerForm";
import StatisticsPage from "./components/StatisticsPage";
import { Container, Divider } from "@mui/material";

function App() {
  const [links, setLinks] = useState([]);

  return (
    <Container maxWidth="md">
      <UrlShortenerForm onShortened={(newLinks) => setLinks((prev) => [...prev, ...newLinks])} />
      <Divider style={{ margin: "24px 0" }} />
      <StatisticsPage links={links} />
    </Container>
  );
}
export default App;

