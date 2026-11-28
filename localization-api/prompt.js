function buildPrompt(item, risk){
    const dueText = item.dueDate ? item.dueDate.toISOString().slice(0, 10) : "No Due Date";

    return `Title: ${item.title}, Status: ${item.status}, Vendor: ${item.vendor}, Due Date: ${dueText}, Risk Level: ${risk} - Tell me why this item is at the current Risk Level`;
}
module.exports = { buildPrompt }