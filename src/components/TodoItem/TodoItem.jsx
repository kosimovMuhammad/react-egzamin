import { Avatar, Card, CardContent, Typography, Box, IconButton, Chip } from "@mui/material";
import { IMAGE_URL } from "../../config/config";
import { Trash2, Edit3, CheckCircle2, Circle } from "lucide-react";

export default function TodoItem({ item, onDelete, onEdit }) {
  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: 320,
        height: 400,
        backgroundColor: "#111",
        borderRadius: "24px",
        border: "1px solid #1a1a1a",
        color: "white",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        },
      }}
    >
      
      <Box
        sx={{
          height: 200,
          width: "100%",
          backgroundImage: `url(${IMAGE_URL}${item.images?.[0]?.imageName})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <CardContent sx={{ p: 2, flexGrow: 1 }}>
        
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Chip
            label={item.isCompleted ? "Completed" : "In Progress"}
            size="small"
            sx={{
              backgroundColor: item.isCompleted ? "#1b5e20" : "#7a5d00",
              color: "white",
              fontSize: "10px",
            }}
          />

          <Box>
            <IconButton size="small" onClick={() => onEdit(item)} sx={{ color: "#aaa" }}>
              <Edit3 size={16} />
            </IconButton>
            <IconButton size="small" onClick={onDelete} sx={{ color: "#aaa" }}>
              <Trash2 size={16} />
            </IconButton>
          </Box>
        </Box>

        
        <Typography fontWeight="bold" fontSize="16px" mb={1}>
          {item.name}
        </Typography>

        <Typography fontSize="13px" color="#777">
          {item.description}
        </Typography>
      </CardContent>

      
      <Box
        sx={{
          px: 2,
          pb: 2,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        {item.isCompleted ? (
          <CheckCircle2 size={22} color="#4caf50" />
        ) : (
          <Circle size={22} color="#555" />
        )}
      </Box>
    </Card>
  );
}