import { Card, CardContent, Chip, Stack, Typography } from "@mui/material";

const typeColor = {
  Placement: "primary",
  Result: "success",
  Event: "warning",
};

export function NotificationCard({ notification }) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 2 }}>
      <CardContent>
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
          <Typography variant="subtitle2" fontWeight={700}>
            {notification.Message}
          </Typography>
          <Chip
            label={notification.Type}
            color={typeColor[notification.Type] ?? "default"}
            size="small"
          />
        </Stack>

        <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "pre-wrap" }}>
          {new Date(notification.Timestamp).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
}
