export const startOfTodayISO = (): string => {
  const now = new Date();
  return now.toISOString().split('T')[0];
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('ja-JP');
};
