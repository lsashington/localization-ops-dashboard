const MS_PER_DAY = 1000 * 60 * 60 * 24;
const SOON_DAYS = 14;


//Calculate the risk level by determining if the due date is 14 days or less, anything more is "ok"
function getRisk(dueDate, status) {
  if (status === "Delivered") return "done";
  if (!dueDate) return "none";

  const daysLeft = (new Date(dueDate).getTime() - Date.now()) / MS_PER_DAY;
  
  if (daysLeft < 0) return "overdue";

  if (daysLeft <= SOON_DAYS) return "soon";
  return "ok";
}

module.exports = { getRisk }