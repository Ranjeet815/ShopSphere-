import { useState } from "react";
import {
  Box,
  IconButton,
  InputBase,
  Paper,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

const SearchBar = ({
  placeholder = "Search products...",
  onSearch,
}) => {
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    onSearch?.(search);
  };

  const handleClear = () => {
    setSearch("");
    onSearch?.("");
  };

  return (
    <Paper
      elevation={2}
      sx={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        maxWidth: 500,
        px: 2,
        py: 0.5,
        borderRadius: 2,
      }}
    >
      <InputBase
        sx={{ flex: 1 }}
        placeholder={placeholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
      />

      {search && (
        <IconButton onClick={handleClear}>
          <ClearIcon />
        </IconButton>
      )}

      <IconButton onClick={handleSearch}>
        <SearchIcon />
      </IconButton>
    </Paper>
  );
};

export default SearchBar;