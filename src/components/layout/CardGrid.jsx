import Grid from "./Grid";
import Box from "./Box";

function CardGrid({ items, renderCard }) {
  return (
    <Grid>
      {items.map((item) => (
        <Box key={item.id} className="col-12 col-sm-6 col-lg-4">
          {renderCard(item)}
        </Box>
      ))}
    </Grid>
  );
}

export default CardGrid;
