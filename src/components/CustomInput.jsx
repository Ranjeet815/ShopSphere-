import TextField from "@mui/material/TextField";

const CustomInput = ({
  label,
  type = "text",
  error,
  helperText,
  ...props
}) => {
  return (
    <TextField
      fullWidth
      margin="normal"
      label={label}
      type={type}
      error={!!error}
      helperText={helperText}
      {...props}
    />
  );
};

export default CustomInput;