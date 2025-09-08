import React, { useState } from "react";
import { Table, TableHead, TableRow, TableBody, TableCell, Button, Typography } from "@mui/material";
import AnalyticsModal from "./AnalyticsModal";

function StatisticsPage({ links }) {
  const [selectedUrl, setSelectedUrl] = useState(null);

  return (
    <>
      <Typography variant="h6">Shortened URLs Statistics</Typography>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Original URL</TableCell>
            <TableCell>Shortened URL</TableCell>
            <TableCell>Created</TableCell>
            <TableCell>Expires</TableCell>
            <TableCell>Click Count</TableCell>
            <TableCell>Analytics</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {links.map((l, idx) => (
            <TableRow key={idx}>
              <TableCell>{l.original}</TableCell>
              <TableCell>{l.shortened}</TableCell>
              <TableCell>{l.createdAt}</TableCell>
              <TableCell>{l.expiresAt}</TableCell>
              <TableCell>{l.clicks.length}</TableCell>
              <TableCell>
                <Button variant="text" onClick={() => setSelectedUrl(l)}>
                  View Analytics
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {selectedUrl && (
        <AnalyticsModal url={selectedUrl} open={!!selectedUrl} onClose={() => setSelectedUrl(null)} />
      )}
    </>
  );
}
export default StatisticsPage;
