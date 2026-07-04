import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Typography,
  CardActionArea,
  Box,
} from "@mui/material";
import { IMAGE_URL } from "../utils/constants";
import { Link as RouterLink } from "react-router-dom";

export const RestaurantCard = ({
  id,
  name,
  cuisines,
  avgRating,
  sla,
  cloudinaryImageId,
  costForTwo,
}) => {
  return (
    <Card sx={{ minWidth: 275, maxWidth: 275 }}>
      <CardMedia
        component="img"
        height="194"
        image={IMAGE_URL + cloudinaryImageId}
        alt={name}
      />
      <CardActionArea component={RouterLink} to={"/menu/"+id}>
        <CardContent>
          <Typography variant="h6" component="div" gutterBottom>
            {name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {cuisines.join(", ")}
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}>
            <Typography variant="body2">Rating: {avgRating}</Typography>
            <Typography variant="body2">
              Delivery: {sla.deliveryTime} mins
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>

      <CardActions>
        <Button size="small">Add to Cart</Button>
      </CardActions>
    </Card>
  );
};
