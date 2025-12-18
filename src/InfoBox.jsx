import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';


export default function InfoBox({info}){
    let INITIAL_URL="data:image/jpeg;base64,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";

    return (
        <div>
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={INITIAL_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <div>Temperature:{info.temp}&deg;C</div>
          <div>FeelsLike : {info.feelslike}</div>
          <div>TempMin : {info.tempMin}</div>
          <div>TempMax : {info.tempMax}</div>
          <div>Humidity : {info.humidity}</div>
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
    </div>
    )
}