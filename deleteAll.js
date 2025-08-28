export const deleteAll = async (ms) => {
  let sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let deleteButton = document.querySelector('button[aria-label*="Delete"');

  try {
    while (deleteButton !== null) {
      deleteButton.click();
      await sleep(ms);
      deleteButton.remove();
      deleteButton = document.querySelector('button[aria-label*="Delete"');
    }

    return true;
  } catch (e) {
    console.error(`${e.name}: ${e.message}`);
    return false;
  }
};
