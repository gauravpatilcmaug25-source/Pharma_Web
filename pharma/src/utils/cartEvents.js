export const dispatchCartUpdate = () => {
  window.dispatchEvent(new Event('cartUpdated'));
};