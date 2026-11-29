const formatJour = new Intl.DateTimeFormat('fr-CA', {
  timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function jourParis(maintenant = new Date()): string {
  return formatJour.format(maintenant);
}

export function ateliersAVenir<T extends { data: { date: string; brouillon: boolean } }>(
  ateliers: T[], maintenant = new Date(),
): T[] {
  const aujourdHui = jourParis(maintenant);
  return ateliers.filter(({ data }) => !data.brouillon && data.date.slice(0, 10) >= aujourdHui)
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
}
