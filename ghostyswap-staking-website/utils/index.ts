export function truncateToDecimalPlaces(value: number, decimals: number) {
  const regex = new RegExp(`^-?\\d+(?:\\.\\d{0,${decimals}})?`);
  const match = value.toString().match(regex);
  if (match) {
    return match[0];
  }
  return value.toString();
}

export function formatTime(ms: number) {
  const days = Math.floor(ms / (24 * 60 * 60 * 1000));
  const daysms = ms % (24 * 60 * 60 * 1000);
  const hours = Math.floor(daysms / (60 * 60 * 1000));
  const hoursms = ms % (60 * 60 * 1000);
  const minutes = Math.floor(hoursms / (60 * 1000));
  const minutesms = ms % (60 * 1000);
  const sec = Math.floor(minutesms / 1000);

  const formattedHours = hours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");
  const formattedSeconds = sec.toString().padStart(2, "0");

  return `${
    days > 1 ? `${days} days ` : ""
  }${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

export function getMonths(sec: bigint): number {
  return Number(sec / BigInt(2592000));
}

export function getEndDate(
  depositTime: bigint,
  depositDuration: bigint
): string {
  return new Date(
    (Number(depositTime) + Number(depositDuration)) * 1000
  ).toISOString();
}

export function calculateApyFromSec(sec: bigint): number {
  if (sec === BigInt(7776000)) {
    return 0.045;
  }
  return 0.15;
}

export function calculateReward(
  deposit: bigint,
  apy: number,
  decimals: number
): string {
  const multiplier = BigInt(10 ** decimals);
  const bigintApy = BigInt(Math.round(apy * Number(multiplier)));
  const reward = deposit * bigintApy;

  const val = reward / multiplier;

  return val.toString();
}
