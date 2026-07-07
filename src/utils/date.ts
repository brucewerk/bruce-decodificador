export function formatRelativeDate(date: string | Date): string {
  const now = new Date();

  const value = new Date(date);

  const diff = Math.floor((now.getTime() - value.getTime()) / 1000);

  if (diff < 10) {
    return "agora mesmo";
  }

  if (diff < 60) {
    return `há ${diff} s`;
  }

  const minutes = Math.floor(diff / 60);

  if (minutes < 60) {
    return `há ${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `há ${hours} h`;
  }

  const days = Math.floor(hours / 24);

  if (days < 30) {
    return `há ${days} dia${days > 1 ? "s" : ""}`;
  }

  const months = Math.floor(days / 30);

  if (months < 12) {
    return `há ${months} mês${months > 1 ? "es" : ""}`;
  }

  const years = Math.floor(months / 12);

  return `há ${years} ano${years > 1 ? "s" : ""}`;
}
