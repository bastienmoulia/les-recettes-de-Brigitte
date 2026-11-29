const formatDate = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' });
const formatDateHeure = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'long', timeStyle: 'short', timeZone: 'UTC',
});

export function dateLongue(iso: string) {
  return formatDate.format(new Date(`${iso}T00:00:00Z`));
}

export function dateHeureLongue(dateParis: string) {
  // Le CMS stocke l’heure murale de Paris, sans fuseau : ne pas la convertir.
  return formatDateHeure.format(new Date(`${dateParis}Z`));
}
