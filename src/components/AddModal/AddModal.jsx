import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Box,
  DialogTitle,
  TextField,
  Typography,
  IconButton,
  Fade,
} from "@mui/material";
import { X, Plus, Image as ImageIcon } from "lucide-react";
import Uploader from "../shared/Uploader";

export default function AddModal({
  open,
  setOpen,
  addUser,
  name,
  setName,
  desc,
  setDesc,
  setFile,
}) {
  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      TransitionComponent={Fade}
      transitionDuration={400}
      PaperProps={{
        sx: {
       
          backgroundImage: "radial-gradient(circle at top right, rgba(217, 138, 106, 0.08), transparent)",
          color: "white",
          borderRadius: "40px",
          border: "1px solid rgba(255, 255, 255, 0.05)",
          maxWidth: "460px",
          boxShadow: "0 25px 80px rgba(0,0,0,0.8)",
          overflow: "hidden",
        },
      }}
    >
      <IconButton
        onClick={() => setOpen(false)}
        sx={{
          position: "absolute",
          right: 24,
          top: 24,
          color: "#444",
          backgroundColor: "rgba(255,255,255,0.03)",
          "&:hover": { color: "white", backgroundColor: "rgba(255,255,255,0.08)" },
        }}
      >
        <X size={18} />
      </IconButton>

      <DialogTitle  sx={{ pt: 6,width:"400px",px: 4, pb: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, fontSize: "28px", letterSpacing: "-0.5px" }}>
          New Task
        </Typography>
        <Typography variant="body2" sx={{ color: "#555", mt: 0.5 }}>
          Create something amazing today.
        </Typography>
      </DialogTitle>

      <DialogContent sx={{ px: 4, py: 2 }}>
        <Box sx={{ display: "flex",flexDirection: "column", gap: 3.5 }}>
          
          <Box
            sx={{
              backgroundColor: "rgba(255,255,255,0.02)",
              borderRadius: "28px",
              p: 3,
              border: "1px dashed rgba(255,255,255,0.1)",
              transition: "0.3s",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              "&:hover": { borderColor: "#d98a6a", backgroundColor: "rgba(217, 138, 106, 0.02)" }
            }}
          >
            <Box sx={{ color: "#d98a6a", mb: 1 }}>
              <ImageIcon size={32} strokeWidth={1.5} />
            </Box>
            <Uploader onChange={(e) => setFile(e.target.files[0])} />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <TextField
              fullWidth
              placeholder="Task title..."
              variant="standard"
              value={name}
              onChange={(e) => setName(e.target.value)}
              InputProps={{
                disableUnderline: true,
                sx: {
                  fontSize: "20px",
                  fontWeight: 600,
                  color: "white",
                  "&::placeholder": { color: "#333", opacity: 1 }
                }
              }}
            />

            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="Add a description..."
              variant="standard"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              InputProps={{
                disableUnderline: true,
                sx: {
                  fontSize: "16px",
                  color: "#888",
                  lineHeight: 1.6,
                  "&::placeholder": { color: "#333", opacity: 1 }
                }
              }}
            />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 4, pb: 6, pt: 3 }}>
        <Button
          fullWidth
          onClick={addUser}
          variant="contained"
          startIcon={<Plus size={20} />}
          sx={{
            backgroundColor: "#fff", 
            color: "#000",
            fontWeight: 700,
            fontSize: "16px",
            borderRadius: "20px",
            py: 1.8,
            textTransform: "none",
            transition: "0.3s",
            "&:hover": {
              backgroundColor: "#d98a6a",
              color: "black",
              transform: "scale(1.02)",
            },
          }}
        >
          Create Task
        </Button>
      </DialogActions>
    </Dialog>
  );
}