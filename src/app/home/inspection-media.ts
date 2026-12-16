export function houseImage(): string {
  return window.matchMedia('(max-width: 760px)').matches
    ? '/assets/inspection/house-small.webp'
    : '/assets/inspection/house.webp';
}
