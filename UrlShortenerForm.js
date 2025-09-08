import React, { useState } from "react";
import { TextField, Button, Grid, Typography } from "@mui/material";

const MAX_URLS = 5;
const initialInput = { url: "", validity: 30, shortcode: "" };

function UrlShortenerForm({ onShortened }) {
  const [inputs, setInputs] = useState(Array(MAX_URLS).fill({ ...initialInput }));
  const [errors, setErrors] = useState(Array(MAX_URLS).fill({}));

  const validate = ({ url, validity, shortcode }) => {
    let err = {};
    if (!/^https?:\/\/.+/.test(url)) err.url = "Invalid URL: Must start with http/https";
    if (isNaN(validity) || validity <= 0) err.validity = "Validity must be a number > 0";
    if (shortcode && !/^[a-zA-Z0-9]+$/.test(shortcode)) err.shortcode = "Shortcode must be alphanumeric";
    return err;
  };

  const handleChange = (idx, field, value) => {
    const newInputs = [...inputs];
    newInputs[idx][field] = value;
    setInputs(newInputs);

    const newErrors = [...errors];
    newErrors[idx] = validate(newInputs[idx]);
    setErrors(newErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true, results = [];

    for (let i = 0; i < MAX_URLS; i++) {
      const input = inputs[i];
      const error = validate(input);
      if (Object.keys(error).length) {
        valid = false;
        setErrors((errs) => {
          const copy = [...errs];
          copy[i] = error;
          return copy;
        });
        continue;
      }
      const short =
        input.shortcode || Math.random().toString(36).substring(2, 8);
      const createdAt = new Date().toISOString();
      const expiresAt = new Date(
        Date.now() + input.validity * 60000
      ).toISOString();

      results.push({
        original: input.url,
        shortened: `http://localhost:3000/${short}`,
        shortcode: short,
        createdAt,
        expiresAt,
        clicks: [],
      });
    }
    if (valid) onShortened(results);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Typography variant="h5">Shorten URLs</Typography>
      <Grid container spacing={2}>
        {inputs.map((inp, idx) => (
          <Grid item xs={12} key={idx}>
            <TextField
              label="Long URL"
              value={inp.url}
              onChange={(e) => handleChange(idx, "url", e.target.value)}
              error={!!errors[idx]?.url}
              helperText={errors[idx]?.url || ""}
              fullWidth required
            />
            <TextField
              label="Validity (minutes, default 30)"
              type="number"
              value={inp.validity}
              onChange={(e) => handleChange(idx, "validity", e.target.value)}
              error={!!errors[idx]?.validity}
              helperText={errors[idx]?.validity || ""}
              fullWidth
            />
            <TextField
              label="Shortcode (optional)"
              value={inp.shortcode}
              onChange={(e) => handleChange(idx, "shortcode", e.target.value)}
              error={!!errors[idx]?.shortcode}
              helperText={errors[idx]?.shortcode || ""}
              fullWidth
            />
          </Grid>
        ))}
      </Grid>
      <Button variant="contained" color="primary" type="submit">Shorten URLs</Button>
    </form>
  );
}
export default UrlShortenerForm;
