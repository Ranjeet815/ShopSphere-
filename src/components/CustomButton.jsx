import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";

const CustomButton = ({
  children,
  loading = false,
  ...props
}) => {
  return (
    <Button
      fullWidth
      variant="contained"
      size="large"
      disabled={loading}
      {...props}
    >
      {loading ? (
        <CircularProgress size={24} color="inherit" />
      ) : (
        children
      )}
    </Button>
  );
};

export default CustomButton;