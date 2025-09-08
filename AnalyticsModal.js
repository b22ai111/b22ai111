import React from "react";
import { Modal, Box, Typography } from "@mui/material";

function AnalyticsModal({ url, open, onClose }) {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={{ background: "#fff", padding: 4, borderRadius: 2, margin: "5vh auto", maxWidth: 500 }}>
        <Typography variant="h6">
          Analytics for {url.shortened}
        </Typography>
        <Typography>Created: {url.createdAt}</Typography>
        <Typography>Expires: {url.expiresAt}</Typography>
        <Typography>Clicked: {url.clicks.length}</Typography>
        {url.clicks.length === 0 ? (
          <Typography>No clicks yet.</Typography>
        ) : (
          <ul>
            {url.clicks.map((click, i) => (
              <li key={i}>
                Time: {click.timestamp}, Source: {click.source}, Location: {click.location}
              </li>
            ))}
          </ul>
        )}
      </Box>
    </Modal>
  );
}
export default AnalyticsModal;
