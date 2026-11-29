const formatDate = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' });

export function dateLongue(iso: string) {
  return formatDate.format(new Date(`${iso}T00:00:00Z`));
}
