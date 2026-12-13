export const ITEMS_PER_PAGE = 10;

export const getLocalDate = (): string => {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
};

export const getMonthValue = (date: string): string => {
  return date.slice(0, 7);
};

export const formatTime = (value: string | null): string => {
  if (!value) return "-";

  return new Date(value).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Jakarta",
  });
};

export const formatDate = (value: string): string => {
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

export const formatDuration = (
  clockInAt: string,
  clockOutAt: string | null,
): string => {
  if (!clockOutAt) return "-";

  const difference =
    new Date(clockOutAt).getTime() - new Date(clockInAt).getTime();

  if (difference <= 0) return "0h 0m";

  const totalMinutes = Math.floor(difference / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${hours}h ${minutes}m`;
};

export const getMonthLabel = (month: string): string => {
  if (!month) return "-";

  return new Date(`${month}-01T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
};

export const getErrorMessage = (
  error: unknown,
  fallback: string,
): string => {
  const err = error as {
    response?: {
      data?: {
        message?: string;
      };
    };
  };

  return err.response?.data?.message || fallback;
};