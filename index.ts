interface Params {
  startDate: string;
  holidaysLeft: number;
  baseSalary: number;
  endDate?: string;
  unpaidDays?: number;
  isCadre?: boolean;
}
function calcCompensations({
  startDate,
  holidaysLeft,
  baseSalary,
  endDate,
  unpaidDays,
  isCadre = true,
}: Params) {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();

  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);
  const yearsSinceStarted = Math.ceil(diffYears);
  console.log("yearsSinceStarted", yearsSinceStarted);
  const noticePeriodMonths = isCadre
    ? yearsSinceStarted === 1
      ? 1
      : yearsSinceStarted <= 5
      ? 2
      : 3
    : 1;
  const noticePeriodCompensation = noticePeriodMonths * baseSalary;
  // console.log("noticePeriodCompensation", noticePeriodCompensation);
  // 1 hour gross salary
  const hourlySalary = baseSalary / 26 / 8;
  // holiday compensation
  const oneDaySalary = baseSalary / 26;
  const holiDaysCompensation = oneDaySalary * holidaysLeft;

  // 1.5 month for each year compensation
  const damageCompensation = 1.5 * baseSalary * yearsSinceStarted;

  // License compensation
  const hoursOfCompensation =
    yearsSinceStarted <= 5
      ? 96
      : yearsSinceStarted <= 10
      ? 144
      : yearsSinceStarted <= 15
      ? 192
      : 240;
  const licenseCompensation =
    hoursOfCompensation * yearsSinceStarted * hourlySalary;
  // calculate unpaid Days
  const unpaidDaysLeft = unpaidDays ? unpaidDays * oneDaySalary : 0;

  return (
    noticePeriodCompensation +
    holiDaysCompensation +
    unpaidDaysLeft +
    licenseCompensation +
    damageCompensation
  ).toFixed(2);
}

const rs = calcCompensations({
  baseSalary: 5400,
  startDate: "01/04/2021",
  holidaysLeft: 0,
  unpaidDays: 0,
});
console.log("rs", rs);
