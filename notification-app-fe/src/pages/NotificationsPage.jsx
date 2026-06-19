import { useState, useMemo } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";

const typeOrder = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

const pageSize = 10;

export function NotificationsPage() {
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const { notifications, loading, error } = useNotifications();

  const sortedNotifications = useMemo(() => {
    return [...notifications].sort((a, b) => {
      const weightA = typeOrder[a.Type] ?? 0;
      const weightB = typeOrder[b.Type] ?? 0;
      if (weightB !== weightA) {
        return weightB - weightA;
      }
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });
  }, [notifications]);

  const filteredNotifications = useMemo(() => {
    if (!filter || filter === "All") {
      return sortedNotifications;
    }
    return sortedNotifications.filter((notification) => notification.Type === filter);
  }, [filter, sortedNotifications]);

  const totalPages = Math.max(1, Math.ceil(filteredNotifications.length / pageSize));
  const currentNotifications = filteredNotifications.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const unreadCount = filteredNotifications.length;

  const handleFilterChange = (newFilter) => {
    if (!newFilter) {
      return;
    }

    setFilter(newFilter);
    setPage(1);
  };

  const handlePageChange = (_, newPage) => {
    setPage(newPage);
  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <Badge badgeContent={unreadCount} color="primary" max={99}>
          <NotificationsIcon sx={{ fontSize: 28 }} />
        </Badge>
        <Typography variant="h5" fontWeight={700}>
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ marginBottom: 3 }}>
        <NotificationFilter value={filter} onChange={handleFilterChange} />
      </Box>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">Failed to load notifications: {error}</Alert>
      )}

      {!loading && !error && currentNotifications.length === 0 && (
        <Alert severity="info">No notifications match the selected filter.</Alert>
      )}

      {!loading && !error && currentNotifications.length > 0 && (
        <Stack spacing={1.5}>
          {currentNotifications.map((notification) => (
            <NotificationCard key={notification.ID} notification={notification} />
          ))}
        </Stack>
      )}

      {!loading && !error && totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}
