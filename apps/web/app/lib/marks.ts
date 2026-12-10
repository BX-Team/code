/** One colour of a pixel logo: its fill and the 1×1 squares painted in it. */
export interface MarkLayer {
  fill: string;
  d: string;
}

const deep = (token: string, amount: number) => `color-mix(in srgb, ${token} ${amount}%, #000)`;

/** The projects' `.github/branding/` logos, each colour swapped for the site token playing the same part. */
export const MARKS: Record<string, MarkLayer[]> = {
  // A calendar page with a tick.
  ndailyrewards: [
    {
      fill: 'var(--rule)',
      d: 'M3 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM12 1h1v1h-1zM3 2h1v1h-1zM6 2h1v1h-1zM9 2h1v1h-1zM12 2h1v1h-1z',
    },
    { fill: 'var(--accent)', d: 'M1 2h2v1h-2zM4 2h2v1h-2zM7 2h2v1h-2zM10 2h2v1h-2zM13 2h2v1h-2zM1 3h14v1h-14z' },
    { fill: deep('var(--accent)', 60), d: 'M1 4h14v1h-14z' },
    {
      fill: 'var(--fg)',
      d: 'M1 5h14v1h-14zM1 6h11v1h-11zM14 6h1v1h-1zM1 7h10v1h-10zM13 7h2v1h-2zM1 8h9v1h-9zM12 8h3v1h-3zM1 9h2v1h-2zM5 9h4v1h-4zM11 9h4v1h-4zM1 10h3v1h-3zM6 10h2v1h-2zM10 10h5v1h-5zM1 11h4v1h-4zM9 11h6v1h-6zM1 12h5v1h-5zM8 12h7v1h-7zM1 13h14v1h-14z',
    },
    {
      fill: deep('var(--accent-2)', 80),
      d: 'M12 6h2v1h-2zM11 7h2v1h-2zM10 8h2v1h-2zM3 9h2v1h-2zM9 9h2v1h-2zM4 10h2v1h-2zM8 10h2v1h-2zM5 11h4v1h-4zM6 12h2v1h-2z',
    },
    { fill: 'var(--dim)', d: 'M1 14h14v1h-14z' },
  ],
};
