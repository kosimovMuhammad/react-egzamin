import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Box
} from "@mui/material";

export default function EditModal({ open, setOpen, onEdit, name, setName, desc, setDesc }) {
  return (
    <Dialog 
      open={open} 
      onClose={() => setOpen(false)}
      PaperProps={{ 
        sx: {
          backgroundColor: "#111",
          color: "white",
          borderRadius: "24px",
          border: "1px solid #1a1a1a",
          width: "400px"
        }
      }}
    >
      <DialogTitle sx={{ fontWeight: "bold" }}>Edit Task</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mt: 1 }}>
          <TextField
            fullWidth
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            InputLabelProps={{ sx: { color: "#666" } }}
            inputProps={{ sx: { color: "white" } }}
            sx={{ "& .MuiOutlinedInput-root": { "& fieldset": { borderColor: "#222" } } }}
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            InputLabelProps={{ sx: { color: "#666" } }}
            inputProps={{ sx: { color: "white" } }}
            sx={{ "& .MuiOutlinedInput-root": { "& fieldset": { borderColor: "#222" } } }}
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={() => setOpen(false)} sx={{ color: "#666" }}>Cancel</Button>
        <Button 
          onClick={onEdit} 
          variant="contained" 
          sx={{ backgroundColor: "#d98a6a", color: "black", "&:hover": { backgroundColor: "#c47a5b" } }}
        >
          Update Task
        </Button>
      </DialogActions>
    </Dialog>
  );
}